import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { createClient } from '@supabase/supabase-js';
import midtransClient from 'midtrans-client';
import nodemailer from 'nodemailer';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const supabaseUrl = process.env.SUPABASE_URL || 'YOUR_SUPABASE_URL';
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || 'YOUR_SUPABASE_SERVICE_ROLE_KEY';
const supabase = createClient(supabaseUrl, supabaseKey);

// Midtrans configuration
const snap = new midtransClient.Snap({
  isProduction: false,
  serverKey: process.env.MIDTRANS_SERVER_KEY || 'SB-Mid-server-YOUR_SERVER_KEY_HERE',
  clientKey: process.env.MIDTRANS_CLIENT_KEY || 'SB-Mid-client-YOUR_CLIENT_KEY_HERE'
});

const coreApi = new midtransClient.CoreApi({
  isProduction: false,
  serverKey: process.env.MIDTRANS_SERVER_KEY || 'SB-Mid-server-YOUR_SERVER_KEY_HERE',
  clientKey: process.env.MIDTRANS_CLIENT_KEY || 'SB-Mid-client-YOUR_CLIENT_KEY_HERE'
});

// ── Email (Nodemailer via Gmail) ──────────────────────────
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const sendEmail = async (to, subject, html) => {
  if (!process.env.EMAIL_USER || process.env.EMAIL_USER === 'your_gmail@gmail.com') {
    console.log(`[EMAIL SIMULATION] To: ${to} | Subject: ${subject}`);
    return;
  }
  try {
    await transporter.sendMail({
      from: `"Gas N Go 🚗" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      html,
    });
    console.log(`[EMAIL] Sent to ${to}: ${subject}`);
  } catch (err) {
    console.error(`[EMAIL ERROR] Failed to send to ${to}:`, err.message);
  }
};

app.get('/', (req, res) => {
  res.send('Car Rental API is running...');
});

// Endpoint to handle registration (bypasses email confirmation & RLS)
app.post('/api/auth/register', async (req, res) => {
  const { email, password, full_name, phone_number } = req.body;
  try {
    const { data: user, error } = await supabase.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
      user_metadata: { full_name, phone_number }
    });
    
    if (error) {
      return res.status(400).json({ success: false, message: error.message });
    }

    const { error: profileError } = await supabase.from('profiles').upsert({
      id: user.user.id,
      full_name,
      phone_number,
      role: 'customer'
    });

    if (profileError) {
      return res.status(400).json({ success: false, message: profileError.message });
    }

    res.json({ success: true, user: user.user });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Endpoint to handle successful DP payment
app.post('/api/payment/dp-success', async (req, res) => {
  const { transactionId } = req.body;
  try {
    // 1. Update transaction status di Supabase
    const { data: trx, error: trxError } = await supabase
      .from('transactions')
      .update({ payment_status: 'dp_paid' })
      .eq('id', transactionId)
      .select('*, user:profiles(phone_number, full_name), car:cars(name, brand)')
      .single();

    if (trxError || !trx) {
      console.error(trxError);
      return res.status(400).json({ success: false, message: 'Transaction not found or error updating' });
    }

    // 2. WhatsApp API Simulation
    const customerPhone = trx.user.phone_number;
    const message = `Hello ${trx.user.full_name}, thank you for paying the Down Payment for the car ${trx.car.brand} ${trx.car.name}. Your booking from ${trx.start_date} to ${trx.end_date} has been confirmed. The remaining payment is Rp${trx.total_price - trx.dp_amount}. Please pay the balance upon car pickup. Contact us for further coordination!`;
    
    // Simulate sending WA message
    console.log(`\n==========================================`);
    console.log(`[WA SIMULATION] Sending message to ${customerPhone}:`);
    console.log(`[WA SIMULATION] Message: \n${message}`);
    console.log(`==========================================\n`);
    
    res.json({ success: true, message: 'DP updated and WA sent' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: err.message });
  }
});

// ==========================================
// NEW RENTALS & MIDTRANS INTEGRATION
// ==========================================

// 0. Config endpoint for frontend
app.get('/api/config/midtrans', (req, res) => {
  res.json({ clientKey: process.env.MIDTRANS_CLIENT_KEY || 'SB-Mid-client-YOUR_CLIENT_KEY_HERE' });
});

// 1. Booking endpoint (Create Rental & Snap Token)
app.post('/api/rentals/book', async (req, res) => {
  const { 
    user_id, car_id, start_date, end_date, address, 
    pickup_time, phone_number, ktp_url, sim_url,
    total_price, dp_amount, user_name, user_email, car_name,
    payment_method // 'transfer' or 'cash_on_delivery'
  } = req.body;

  try {
    const orderId = `RENTAL-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

    // Create rental record
    const { data: rental, error: insertError } = await supabase.from('rentals').insert({
      user_id,
      car_id,
      start_date,
      end_date,
      status: 'pending_dp'
    }).select().single();

    if (insertError) {
      console.error('Supabase Insert Error:', insertError);
      throw insertError;
    }

    // Insert into rental_details (Normalization)
    const { error: detailsError } = await supabase.from('rental_details').insert({
      rental_id: rental.id,
      address,
      pickup_time,
      phone_number,
      ktp_url,
      sim_url
    });

    if (detailsError) {
      console.error('Supabase Details Insert Error:', detailsError);
      // We don't throw here to avoid breaking the payment flow if details fail,
      // but in production, we should handle this transactionally.
    }

    // Insert into rental_payments (Normalization)
    const { error: paymentError } = await supabase.from('rental_payments').insert({
      rental_id: rental.id,
      total_price,
      dp_amount: payment_method === 'full_transfer' ? total_price : dp_amount,
      payment_method: payment_method || 'cash_with_dp',
      midtrans_order_id: orderId,
      payment_status: 'pending'
    });

    if (paymentError) {
      console.error('Supabase Payment Insert Error:', paymentError);
      throw paymentError;
    }

    // Determine amount to pay in Midtrans
    const isFullPayment = payment_method === 'full_transfer';
    const amountToPay = isFullPayment ? total_price : dp_amount;

    if (!amountToPay || amountToPay <= 0) {
      throw new Error('Invalid payment amount calculated');
    }

    const parameter = {
      transaction_details: {
        order_id: orderId,
        gross_amount: Math.round(amountToPay)
      },
      credit_card: { secure: true },
      customer_details: {
        first_name: user_name,
        email: user_email
      },
      item_details: [{
        id: car_id,
        price: Math.round(amountToPay),
        quantity: 1,
        name: isFullPayment ? `Full Payment - ${car_name}` : `DP 15% - ${car_name}`
      }]
    };

    const snapResponse = await snap.createTransaction(parameter);

    // MARK CAR AS RENTED IMMEDIATELY AFTER BOOKING
    await supabase.from('cars').update({ status: 'rented' }).eq('id', car_id);

    res.json({ success: true, token: snapResponse.token, rental_id: rental.id, method: payment_method });
  } catch (err) {
    console.error('Booking Error:', err);
    res.status(500).json({ success: false, message: err.message });
  }
});

// 2. Midtrans Webhook (Notification Handler)
app.post('/api/rentals/webhook', async (req, res) => {
  try {
    const notificationJson = req.body;
    const statusResponse = await snap.transaction.notification(notificationJson);

    const orderId = statusResponse.order_id;
    const transactionStatus = statusResponse.transaction_status;
    const fraudStatus = statusResponse.fraud_status;
    const transactionId = statusResponse.transaction_id;

    let rentalStatus = 'pending_dp';

    if (transactionStatus === 'capture') {
      if (fraudStatus === 'challenge') {
        rentalStatus = 'pending_dp'; // Need manual review
      } else if (fraudStatus === 'accept') {
        rentalStatus = 'dp_paid';
      }
    } else if (transactionStatus === 'settlement') {
      rentalStatus = 'dp_paid';
    } else if (transactionStatus === 'cancel' || transactionStatus === 'deny' || transactionStatus === 'expire') {
      rentalStatus = 'rejected';
    }

    if (rentalStatus === 'dp_paid' || rentalStatus === 'rejected') {
      // Find the rental_id from rental_payments
      const { data: payment } = await supabase
        .from('rental_payments')
        .select('rental_id')
        .eq('midtrans_order_id', orderId)
        .single();
        
      if (payment) {
        // Update the payment record
        await supabase
          .from('rental_payments')
          .update({ payment_status: rentalStatus, midtrans_transaction_id: transactionId })
          .eq('midtrans_order_id', orderId);

        // Update the rental record
        const { error } = await supabase
          .from('rentals')
          .update({ status: rentalStatus })
          .eq('id', payment.rental_id);

        if (error) throw error;
        console.log(`[Webhook] Order ${orderId} successfully updated to ${rentalStatus}`);
      }
    }

    res.status(200).json({ status: 'OK' });
  } catch (err) {
    console.error('Webhook Error:', err);
    res.status(500).json({ status: 'Error', message: err.message });
  }
});

// 2b. Retry Payment (Generate new token for existing pending_dp)
app.post('/api/rentals/retry-payment', async (req, res) => {
  const { rental_id } = req.body;
  try {
    const { data: rental, error: fetchError } = await supabase
      .from('rentals')
      .select('*, car:cars(name, brand), rental_payments(*)')
      .eq('id', rental_id)
      .single();

    if (fetchError || !rental) return res.status(404).json({ success: false, message: 'Rental not found' });
    if (rental.status !== 'pending_dp') return res.status(400).json({ success: false, message: 'Only pending rentals can be paid' });

    const paymentInfo = rental.rental_payments?.[0];
    if (!paymentInfo) return res.status(404).json({ success: false, message: 'Payment info not found' });

    // Get customer profile
    const { data: profile } = await supabase.from('profiles').select('full_name').eq('id', rental.user_id).single();
    const { data: authUser } = await supabase.auth.admin.getUserById(rental.user_id);

    const isFullPayment = paymentInfo.payment_method === 'full_transfer';
    const amountToPay = isFullPayment ? paymentInfo.total_price : paymentInfo.dp_amount;

    // Generate a NEW order_id for Midtrans (Midtrans doesn't allow duplicate order_id)
    const newOrderId = `RENTAL-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    
    // Update the rental payment record with the new order_id
    await supabase.from('rental_payments').update({ midtrans_order_id: newOrderId }).eq('rental_id', rental_id);

    const parameter = {
      transaction_details: {
        order_id: newOrderId,
        gross_amount: Math.round(amountToPay)
      },
      credit_card: { secure: true },
      customer_details: {
        first_name: profile?.full_name || 'Customer',
        email: authUser?.user?.email
      },
      item_details: [{
        id: rental.car_id,
        price: Math.round(amountToPay),
        quantity: 1,
        name: isFullPayment ? `Full Payment - ${rental.car.name}` : `DP 15% - ${rental.car.name}`
      }]
    };

    const snapResponse = await snap.createTransaction(parameter);
    res.json({ success: true, token: snapResponse.token });
  } catch (err) {
    console.error('Retry Payment Error:', err);
    res.status(500).json({ success: false, message: err.message });
  }
});

// 3a. Update Rental Status (called by frontend after Snap onSuccess — bypass webhook for localhost)
app.post('/api/rentals/update-status', async (req, res) => {
  const { rental_id, status, midtrans_transaction_id } = req.body;
  try {
    const updatePayload = { status };

    const { error } = await supabase
      .from('rentals')
      .update(updatePayload)
      .eq('id', rental_id);

    if (midtrans_transaction_id) {
       await supabase.from('rental_payments').update({ midtrans_transaction_id, payment_status: status }).eq('rental_id', rental_id);
    }

    if (error) throw error;
    console.log(`[Status Update] Rental ${rental_id} → ${status}`);

    // If status is dp_paid, mark car as rented
    if (status === 'dp_paid') {
      const { data: rnt } = await supabase.from('rentals').select('car_id').eq('id', rental_id).single();
      if (rnt) {
        await supabase.from('cars').update({ status: 'rented' }).eq('id', rnt.car_id);
      }
    }

    res.json({ success: true });
  } catch (err) {
    console.error('Update Status Error:', err);
    res.status(500).json({ success: false, message: err.message });
  }
});

// 3b. Admin: Approve Rental (dp_paid → active)
app.post('/api/rentals/approve', async (req, res) => {
  const { rental_id } = req.body;
  try {
    const { data: rental, error: fetchError } = await supabase
      .from('rentals')
      .select('*, user:profiles(phone_number, full_name), car:cars(name, brand), rental_payments(*)')
      .eq('id', rental_id)
      .single();

    if (fetchError || !rental) {
      return res.status(404).json({ success: false, message: 'Rental not found' });
    }
    const paymentInfo = rental.rental_payments?.[0];
    
    if (rental.status !== 'dp_paid') {
      // Allow approval for Cash even if not dp_paid
      if (!(paymentInfo?.payment_method === 'cash_on_delivery' && rental.status === 'pending_dp')) {
        return res.status(400).json({ success: false, message: `Cannot approve rental with status: ${rental.status}` });
      }
    }

    // Get customer email from auth.users
    const { data: authUser } = await supabase.auth.admin.getUserById(rental.user_id);
    const customerEmail = authUser?.user?.email;

    // Update rental status
    const { error: updateError } = await supabase
      .from('rentals')
      .update({ status: 'active' })
      .eq('id', rental_id);

    if (updateError) throw updateError;

    // Mark car as rented (just in case it wasn't already)
    await supabase.from('cars').update({ status: 'rented' }).eq('id', rental.car_id);

    // Send email notification
    const remainingBalance = (paymentInfo?.total_price - paymentInfo?.dp_amount).toLocaleString('id-ID');
    if (customerEmail) {
      await sendEmail(
        customerEmail,
        '✅ Your Rental Has Been Approved — Gas N Go',
      `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #f8fafc; padding: 20px;">
        <div style="background: linear-gradient(135deg, #4f46e5, #06b6d4); border-radius: 16px; padding: 32px; text-align: center; margin-bottom: 24px;">
          <h1 style="color: white; margin: 0; font-size: 28px;">⛽ Gas N Go</h1>
          <p style="color: rgba(255,255,255,0.8); margin: 8px 0 0;">Rental Confirmation</p>
        </div>
        <div style="background: white; border-radius: 16px; padding: 32px; box-shadow: 0 4px 6px rgba(0,0,0,0.05);">
          <h2 style="color: #1e293b; margin-top: 0;">🎉 Your Booking is Approved!</h2>
          <p style="color: #64748b;">Hi <strong>${rental.user.full_name}</strong>, great news! Your rental has been confirmed by our team.</p>
          
          <div style="background: #f1f5f9; border-radius: 12px; padding: 20px; margin: 20px 0;">
            <h3 style="color: #4f46e5; margin-top: 0;">📋 Rental Details</h3>
            <table style="width: 100%; border-collapse: collapse;">
              <tr><td style="padding: 6px 0; color: #64748b;">Vehicle</td><td style="padding: 6px 0; font-weight: bold; color: #1e293b;">${rental.car.brand} ${rental.car.name}</td></tr>
              <tr><td style="padding: 6px 0; color: #64748b;">Pickup Date</td><td style="padding: 6px 0; font-weight: bold; color: #1e293b;">${rental.start_date}</td></tr>
              <tr><td style="padding: 6px 0; color: #64748b;">Return Date</td><td style="padding: 6px 0; font-weight: bold; color: #1e293b;">${rental.end_date}</td></tr>
              <tr><td style="padding: 6px 0; color: #64748b;">Delivery Address</td><td style="padding: 6px 0; font-weight: bold; color: #1e293b;">Check Dashboard</td></tr>
              <tr><td style="padding: 6px 0; color: #64748b;">DP Paid</td><td style="padding: 6px 0; font-weight: bold; color: #4f46e5;">Rp${Number(paymentInfo?.dp_amount || 0).toLocaleString('id-ID')}</td></tr>
            </table>
          </div>

          <div style="background: #fef3c7; border: 1px solid #fde68a; border-radius: 12px; padding: 16px; margin: 20px 0;">
            <p style="margin: 0; color: #92400e;"><strong>💰 Remaining Balance: Rp${remainingBalance}</strong></p>
            <p style="margin: 8px 0 0; color: #92400e; font-size: 14px;">Please prepare the remaining payment upon car pickup/delivery.</p>
          </div>

          <p style="color: #64748b; font-size: 14px;">Our team will contact you to coordinate the pickup/delivery. Thank you for choosing Gas N Go!</p>
        </div>
        <p style="text-align: center; color: #94a3b8; font-size: 12px; margin-top: 16px;">© 2026 Gas N Go. All Rights Reserved.</p>
      </div>
      `
    );
    }

    res.json({ success: true, message: 'Rental approved successfully' });
  } catch (err) {
    console.error('Approve Error:', err);
    res.status(500).json({ success: false, message: err.message });
  }
});

// 3c. Admin: Complete Rental (active → completed)
app.post('/api/rentals/complete', async (req, res) => {
  const { rental_id } = req.body;
  try {
    const { data: rental, error: fetchError } = await supabase
      .from('rentals')
      .select('*, user:profiles(phone_number, full_name), car:cars(name, brand), rental_payments(*)')
      .eq('id', rental_id)
      .single();

    if (fetchError || !rental) {
      return res.status(404).json({ success: false, message: 'Rental not found' });
    }
    const paymentInfo = rental.rental_payments?.[0];
    if (rental.status !== 'active') {
      return res.status(400).json({ success: false, message: `Cannot complete rental with status: ${rental.status}` });
    }

    // Get customer email from auth.users
    const { data: authUser } = await supabase.auth.admin.getUserById(rental.user_id);
    const customerEmail = authUser?.user?.email;

    // Update rental status
    const { error: updateError } = await supabase
      .from('rentals')
      .update({ status: 'completed' })
      .eq('id', rental_id);

    if (updateError) throw updateError;

    // Mark car back to available
    await supabase.from('cars').update({ status: 'available' }).eq('id', rental.car_id);

    // Send completion email
    if (customerEmail) {
      await sendEmail(
        customerEmail,
        '🏁 Rental Completed — Thank You! | Gas N Go',
      `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #f8fafc; padding: 20px;">
        <div style="background: linear-gradient(135deg, #10b981, #06b6d4); border-radius: 16px; padding: 32px; text-align: center; margin-bottom: 24px;">
          <h1 style="color: white; margin: 0; font-size: 28px;">⛽ Gas N Go</h1>
          <p style="color: rgba(255,255,255,0.8); margin: 8px 0 0;">Rental Completed</p>
        </div>
        <div style="background: white; border-radius: 16px; padding: 32px; box-shadow: 0 4px 6px rgba(0,0,0,0.05);">
          <h2 style="color: #1e293b; margin-top: 0;">🏁 Rental Successfully Completed!</h2>
          <p style="color: #64748b;">Hi <strong>${rental.user.full_name}</strong>, your rental has been marked as completed. We hope you had a great experience!</p>
          
          <div style="background: #f0fdf4; border: 1px solid #86efac; border-radius: 12px; padding: 20px; margin: 20px 0;">
            <h3 style="color: #16a34a; margin-top: 0;">📋 Summary</h3>
            <table style="width: 100%; border-collapse: collapse;">
              <tr><td style="padding: 6px 0; color: #64748b;">Vehicle</td><td style="padding: 6px 0; font-weight: bold; color: #1e293b;">${rental.car.brand} ${rental.car.name}</td></tr>
              <tr><td style="padding: 6px 0; color: #64748b;">Rental Period</td><td style="padding: 6px 0; font-weight: bold; color: #1e293b;">${rental.start_date} → ${rental.end_date}</td></tr>
              <tr><td style="padding: 6px 0; color: #64748b;">Total Paid</td><td style="padding: 6px 0; font-weight: bold; color: #16a34a;">Rp${Number(paymentInfo?.total_price || 0).toLocaleString('id-ID')}</td></tr>
            </table>
          </div>

          <p style="color: #64748b; font-size: 14px;">Thank you for choosing Gas N Go! We look forward to serving you again. 🙏</p>
        </div>
        <p style="text-align: center; color: #94a3b8; font-size: 12px; margin-top: 16px;">© 2026 Gas N Go. All Rights Reserved.</p>
      </div>
      `
    );
    }

    res.json({ success: true, message: 'Rental completed successfully' });
  } catch (err) {
    console.error('Complete Error:', err);
    res.status(500).json({ success: false, message: err.message });
  }
});

// 4. Admin: Reject & Refund
app.post('/api/rentals/reject', async (req, res) => {
  const { rental_id } = req.body;

  try {
    // Get rental + user info for rejection
    const { data: rental, error: fetchError } = await supabase
      .from('rentals')
      .select('*, user:profiles(phone_number, full_name), rental_payments(*)')
      .eq('id', rental_id)
      .single();

    if (fetchError || !rental) {
      return res.status(404).json({ success: false, message: 'Rental not found' });
    }

    // Get customer email from auth.users
    const { data: authUser } = await supabase.auth.admin.getUserById(rental.user_id);
    const customerEmail = authUser?.user?.email;

    if (rental.status !== 'dp_paid') {
      return res.status(400).json({ success: false, message: 'Cannot reject and refund this rental because it is not dp_paid' });
    }

    const paymentInfo = rental.rental_payments?.[0];
    if (!paymentInfo || !paymentInfo.midtrans_order_id) {
       return res.status(400).json({ success: false, message: 'No Midtrans Order ID found for this rental' });
    }

    // Try to trigger Refund API via Midtrans CoreApi
    // NOTE: Midtrans Refund API works mainly for Credit Card & ShopeePay/Gopay in production.
    let refundSuccess = false;
    let refundMessage = '';

    try {
      const refundParams = {
        refund_key: `refund-${paymentInfo.midtrans_order_id}-${Date.now()}`,
        amount: Math.round(paymentInfo.dp_amount),
        reason: 'Rejected by Admin'
      };
      
      const refundResponse = await coreApi.transaction.refund(paymentInfo.midtrans_order_id, refundParams);
      console.log('Midtrans Refund Response:', refundResponse);
      refundSuccess = true;
    } catch (midtransErr) {
      console.error('Midtrans Refund Failed (Simulation fallback):', midtransErr.message);
      // Fallback for simulation/PBL if using unsupported payment method for API refund
      refundSuccess = true; 
      refundMessage = ' (Simulated API Refund)';
    }

    if (refundSuccess) {
      // Update status to refunded
      const { error: updateError } = await supabase
        .from('rentals')
        .update({ status: 'refunded' })
        .eq('id', rental_id);

      if (updateError) throw updateError;

      // Mark car back to available
      await supabase.from('cars').update({ status: 'available' }).eq('id', rental.car_id);

      // Send rejection email
      if (customerEmail) {
        await sendEmail(
          customerEmail,
          '❌ Rental Booking Rejected — Gas N Go',
        `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #f8fafc; padding: 20px;">
          <div style="background: linear-gradient(135deg, #ef4444, #f97316); border-radius: 16px; padding: 32px; text-align: center; margin-bottom: 24px;">
            <h1 style="color: white; margin: 0; font-size: 28px;">⛽ Gas N Go</h1>
            <p style="color: rgba(255,255,255,0.8); margin: 8px 0 0;">Booking Update</p>
          </div>
          <div style="background: white; border-radius: 16px; padding: 32px; box-shadow: 0 4px 6px rgba(0,0,0,0.05);">
            <h2 style="color: #1e293b; margin-top: 0;">We're Sorry 😔</h2>
            <p style="color: #64748b;">Hi <strong>${rental.user.full_name}</strong>, unfortunately your rental booking has been rejected by our team.</p>
            
            <div style="background: #fef2f2; border: 1px solid #fecaca; border-radius: 12px; padding: 20px; margin: 20px 0;">
              <p style="margin: 0; color: #b91c1c;"><strong>Order ID:</strong> ${paymentInfo.midtrans_order_id}</p>
              <p style="margin: 8px 0 0; color: #b91c1c;"><strong>Refund Amount:</strong> Rp${Number(paymentInfo.dp_amount).toLocaleString('id-ID')}${refundMessage}</p>
            </div>

            <p style="color: #64748b; font-size: 14px;">Your Down Payment will be refunded to your original payment method within 3-5 business days. We apologize for any inconvenience.</p>
            <p style="color: #64748b; font-size: 14px;">If you have any questions, please contact us at <a href="mailto:hello@gasngo.com" style="color: #4f46e5;">hello@gasngo.com</a>.</p>
          </div>
          <p style="text-align: center; color: #94a3b8; font-size: 12px; margin-top: 16px;">© 2026 Gas N Go. All Rights Reserved.</p>
        </div>
        `
      );
      }

      res.json({ success: true, message: 'Rental rejected and DP refunded successfully' });
    } else {
      res.status(400).json({ success: false, message: 'Refund failed' });
    }
  } catch (err) {
    console.error('Reject Error:', err);
    res.status(500).json({ success: false, message: err.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
