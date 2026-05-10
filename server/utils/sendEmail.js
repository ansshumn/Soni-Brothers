const nodemailer = require('nodemailer');

const createTransporter = () => {
    return nodemailer.createTransport({
        host: process.env.SMTP_HOST || 'smtp.mailtrap.io',
        port: parseInt(process.env.SMTP_PORT) || 2525,
        auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS
        }
    });
};

const brandHeader = `
    <div style="background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%); padding: 32px; text-align: center; border-bottom: 3px solid #B8860B;">
        <h1 style="font-family: 'Georgia', serif; color: #B8860B; font-size: 28px; letter-spacing: 6px; margin: 0;">SONI BROTHERS</h1>
        <p style="font-family: 'Arial', sans-serif; color: #999; font-size: 10px; letter-spacing: 4px; margin: 8px 0 0 0;">स्पर्श OF GOLD</p>
    </div>
`;

const brandFooter = `
    <div style="background: #1a1a1a; padding: 24px; text-align: center; border-top: 1px solid #333;">
        <p style="font-family: 'Arial', sans-serif; color: #666; font-size: 11px; margin: 0 0 8px 0;">
            Soni Brothers Jewellers • Ahmedabad, Gujarat
        </p>
        <p style="font-family: 'Arial', sans-serif; color: #555; font-size: 10px; margin: 0;">
            BIS Hallmarked | Certified Jewellery | Since 1985
        </p>
    </div>
`;

const wrapInTemplate = (bodyContent) => `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
<body style="margin: 0; padding: 0; background-color: #f5f0e8; font-family: 'Arial', sans-serif;">
    <div style="max-width: 600px; margin: 0 auto; background: #fff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.08);">
        ${brandHeader}
        <div style="padding: 40px 32px;">
            ${bodyContent}
        </div>
        ${brandFooter}
    </div>
</body>
</html>
`;

// ============ EMAIL TEMPLATES ============

const sendWelcomeEmail = async (user) => {
    const html = wrapInTemplate(`
        <h2 style="font-family: 'Georgia', serif; color: #1a1a1a; font-size: 24px; margin: 0 0 16px 0;">Welcome, ${user.name}</h2>
        <p style="color: #666; line-height: 1.8; font-size: 14px;">
            Thank you for joining the Soni Brothers family. We're delighted to have you as part of our community of discerning jewelry connoisseurs.
        </p>
        <p style="color: #666; line-height: 1.8; font-size: 14px;">
            Explore our curated collections of hallmarked gold, premium silver, and certified gemstones — all crafted by master artisans.
        </p>
        <div style="text-align: center; margin: 32px 0;">
            <a href="${process.env.CLIENT_URL || 'http://localhost:5173'}" 
               style="display: inline-block; background: #B8860B; color: #fff; padding: 14px 40px; text-decoration: none; border-radius: 50px; font-size: 12px; font-weight: bold; letter-spacing: 3px;">
                EXPLORE COLLECTIONS
            </a>
        </div>
    `);

    try {
        const transporter = createTransporter();
        await transporter.sendMail({
            from: `"Soni Brothers" <${process.env.FROM_EMAIL || 'noreply@sonibrothers.com'}>`,
            to: user.email,
            subject: 'Welcome to Soni Brothers — स्पर्श of Gold',
            html
        });
        console.log(`Welcome email sent to ${user.email}`);
    } catch (error) {
        console.error('Welcome email failed:', error.message);
    }
};

const sendOrderConfirmation = async (user, order) => {
    const itemsHtml = order.items.map(item => `
        <tr>
            <td style="padding: 12px 0; border-bottom: 1px solid #f0ebe0; font-size: 14px; color: #333;">${item.name || 'Jewelry Item'}</td>
            <td style="padding: 12px 0; border-bottom: 1px solid #f0ebe0; font-size: 14px; color: #666; text-align: center;">${item.quantity}</td>
            <td style="padding: 12px 0; border-bottom: 1px solid #f0ebe0; font-size: 14px; color: #B8860B; text-align: right; font-weight: bold;">₹${(item.price * item.quantity).toLocaleString()}</td>
        </tr>
    `).join('');

    const html = wrapInTemplate(`
        <div style="text-align: center; margin-bottom: 24px;">
            <div style="width: 60px; height: 60px; background: #f0ebe0; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; margin-bottom: 16px;">
                <span style="font-size: 28px;">✓</span>
            </div>
            <h2 style="font-family: 'Georgia', serif; color: #1a1a1a; font-size: 22px; margin: 0;">Order Confirmed</h2>
            <p style="color: #999; font-size: 12px; letter-spacing: 2px; margin-top: 8px;">ORDER #${order._id?.toString().slice(-8).toUpperCase() || 'N/A'}</p>
        </div>

        <p style="color: #666; line-height: 1.8; font-size: 14px;">
            Dear ${user.name}, your order has been placed successfully. Our artisans will begin preparing your exquisite piece.
        </p>

        <table style="width: 100%; border-collapse: collapse; margin: 24px 0;">
            <thead>
                <tr style="border-bottom: 2px solid #B8860B;">
                    <th style="text-align: left; padding: 8px 0; font-size: 10px; color: #999; letter-spacing: 2px;">ITEM</th>
                    <th style="text-align: center; padding: 8px 0; font-size: 10px; color: #999; letter-spacing: 2px;">QTY</th>
                    <th style="text-align: right; padding: 8px 0; font-size: 10px; color: #999; letter-spacing: 2px;">AMOUNT</th>
                </tr>
            </thead>
            <tbody>${itemsHtml}</tbody>
        </table>

        <div style="background: #faf7f0; padding: 20px; border-radius: 12px; margin: 24px 0;">
            <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                <span style="color: #999; font-size: 13px;">Total Amount</span>
                <span style="color: #B8860B; font-size: 20px; font-weight: bold; font-family: 'Georgia', serif;">₹${order.totalAmount?.toLocaleString() || '0'}</span>
            </div>
        </div>

        <p style="color: #999; font-size: 12px; text-align: center;">
            Estimated delivery: 5-7 business days
        </p>
    `);

    try {
        const transporter = createTransporter();
        await transporter.sendMail({
            from: `"Soni Brothers" <${process.env.FROM_EMAIL || 'noreply@sonibrothers.com'}>`,
            to: user.email,
            subject: `Order Confirmed — #${order._id?.toString().slice(-8).toUpperCase() || 'NEW'}`,
            html
        });
        console.log(`Order confirmation sent to ${user.email}`);
    } catch (error) {
        console.error('Order confirmation email failed:', error.message);
    }
};

const sendBespokeConfirmation = async (user, bespoke) => {
    const html = wrapInTemplate(`
        <div style="text-align: center; margin-bottom: 24px;">
            <div style="width: 60px; height: 60px; background: linear-gradient(135deg, #B8860B 0%, #DAA520 100%); border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; margin-bottom: 16px;">
                <span style="font-size: 24px; color: #fff;">✦</span>
            </div>
            <h2 style="font-family: 'Georgia', serif; color: #1a1a1a; font-size: 22px; margin: 0;">Bespoke Request Received</h2>
        </div>

        <p style="color: #666; line-height: 1.8; font-size: 14px;">
            Dear ${user.name}, we've received your custom jewelry request and our master artisans are excited to bring your vision to life.
        </p>

        <div style="background: #faf7f0; padding: 24px; border-radius: 12px; margin: 24px 0; border-left: 4px solid #B8860B;">
            <h3 style="font-family: 'Georgia', serif; color: #1a1a1a; font-size: 16px; margin: 0 0 16px 0;">Your Design Brief</h3>
            <table style="width: 100%;">
                <tr>
                    <td style="padding: 6px 0; color: #999; font-size: 12px; letter-spacing: 1px; width: 120px;">METAL</td>
                    <td style="padding: 6px 0; color: #333; font-size: 14px; font-weight: bold;">${bespoke.metal}</td>
                </tr>
                ${bespoke.stone ? `<tr><td style="padding: 6px 0; color: #999; font-size: 12px; letter-spacing: 1px;">STONE</td><td style="padding: 6px 0; color: #333; font-size: 14px; font-weight: bold;">${bespoke.stone}</td></tr>` : ''}
                ${bespoke.engraving ? `<tr><td style="padding: 6px 0; color: #999; font-size: 12px; letter-spacing: 1px;">ENGRAVING</td><td style="padding: 6px 0; color: #333; font-size: 14px; font-weight: bold;">${bespoke.engraving}</td></tr>` : ''}
                ${bespoke.budget ? `<tr><td style="padding: 6px 0; color: #999; font-size: 12px; letter-spacing: 1px;">BUDGET</td><td style="padding: 6px 0; color: #B8860B; font-size: 14px; font-weight: bold;">₹${bespoke.budget.toLocaleString()}</td></tr>` : ''}
            </table>
            <p style="color: #666; font-size: 13px; margin: 16px 0 0 0; line-height: 1.6;">"${bespoke.description}"</p>
        </div>

        <p style="color: #666; font-size: 14px; line-height: 1.8;">
            <strong>Estimated Timeline:</strong> ${bespoke.estimatedDays || 14} days<br>
            Our design consultant will contact you within 24 hours to discuss your requirements in detail.
        </p>
    `);

    try {
        const transporter = createTransporter();
        await transporter.sendMail({
            from: `"Soni Brothers Atelier" <${process.env.FROM_EMAIL || 'noreply@sonibrothers.com'}>`,
            to: user.email,
            subject: 'Your Bespoke Journey Begins — Soni Brothers',
            html
        });
        console.log(`Bespoke confirmation sent to ${user.email}`);
    } catch (error) {
        console.error('Bespoke confirmation email failed:', error.message);
    }
};

const sendShippingUpdate = async (user, order, trackingId) => {
    const html = wrapInTemplate(`
        <div style="text-align: center; margin-bottom: 24px;">
            <div style="width: 60px; height: 60px; background: #e8f5e9; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; margin-bottom: 16px;">
                <span style="font-size: 28px;">📦</span>
            </div>
            <h2 style="font-family: 'Georgia', serif; color: #1a1a1a; font-size: 22px; margin: 0;">Your Order Has Shipped!</h2>
        </div>

        <p style="color: #666; line-height: 1.8; font-size: 14px;">
            Dear ${user.name}, great news! Your jewelry order has been carefully packaged and shipped.
        </p>

        <div style="background: #faf7f0; padding: 20px; border-radius: 12px; margin: 24px 0; text-align: center;">
            <p style="color: #999; font-size: 10px; letter-spacing: 3px; margin: 0 0 8px 0;">TRACKING ID</p>
            <p style="color: #B8860B; font-size: 18px; font-weight: bold; font-family: 'Courier New', monospace; letter-spacing: 3px; margin: 0;">
                ${trackingId || 'PROCESSING'}
            </p>
        </div>

        <p style="color: #999; font-size: 12px; text-align: center;">
            Expected delivery within 3-5 business days.
        </p>
    `);

    try {
        const transporter = createTransporter();
        await transporter.sendMail({
            from: `"Soni Brothers" <${process.env.FROM_EMAIL || 'noreply@sonibrothers.com'}>`,
            to: user.email,
            subject: 'Your Soni Brothers Order Has Shipped! 📦',
            html
        });
        console.log(`Shipping update sent to ${user.email}`);
    } catch (error) {
        console.error('Shipping email failed:', error.message);
    }
};

module.exports = {
    sendWelcomeEmail,
    sendOrderConfirmation,
    sendBespokeConfirmation,
    sendShippingUpdate
};
