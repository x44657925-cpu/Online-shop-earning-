CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE,
    password VARCHAR(255),
    balance DECIMAL(10,2) DEFAULT 0.00,
    total_earnings DECIMAL(10,2) DEFAULT 0.00,
    refer_code VARCHAR(20) UNIQUE,
    referred_by VARCHAR(20),
    status ENUM('pending', 'verified') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE transactions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    type ENUM('deposit', 'withdraw', 'earning', 'commission'),
    amount DECIMAL(10,2),
    method VARCHAR(20), -- bKash, Nagad, Rocket
    status ENUM('pending', 'completed', 'rejected') DEFAULT 'pending',
    txid VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);<?php
// কানেকশন এবং সেশন চেক এখানে থাকবে
include 'db.php'; 
$user_id = $_SESSION['user_id'];
$user = mysqli_fetch_assoc(mysqli_query($conn, "SELECT * FROM users WHERE id='$user_id'"));
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>User Dashboard</title>
    <link rel="stylesheet" href="style.css"> <!-- সিএসএস ফাইল -->
    <style>
        .card-container { display: flex; gap: 20px; }
        .card { padding: 20px; border: 1px solid #ddd; border-radius: 8px; flex: 1; text-align: center; }
        .btn { background: #27ae60; color: white; padding: 10px; text-decoration: none; border-radius: 5px; }
    </style>
</head>
<body>
    <div class="sidebar">
        <h2>My Panel</h2>
        <ul>
            <li><a href="products.php">🛒 Products & Earn</a></li>
            <li><a href="deposit.php">💰 Deposit</a></li>
            <li><a href="withdraw.php">💸 Withdraw</a></li>
            <li><a href="referral.php">👥 My Team</a></li>
            <li><a href="kyc.php">🛡️ Verification</a></li>
            <li><a href="logout.php">🚪 Logout</a></li>
        </ul>
    </div>

    <div class="content">
        <h1>Welcome, <?php echo $user['username']; ?></h1>
        
        <div class="card-container">
            <div class="card">
                <h3>Balance</h3>
                <p>৳ <?php echo $user['balance']; ?></p>
            </div>
            <div class="card">
                <h3>Total Earnings</h3>
                <p>৳ <?php echo $user['total_earnings']; ?></p>
            </div>
            <div class="card">
                <h3>Referral Code</h3>
                <p><strong><?php echo $user['refer_code']; ?></strong></p>
            </div>
        </div>

        <h3>📜 Transaction History</h3>
        <table>
            <tr><th>Date</th><th>Type</th><th>Amount</th><th>Status</th></tr>
            <!-- লুপ চালিয়ে ডাটাবেস থেকে ট্রানজেকশন দেখান -->
        </table>
    </div>
</body>
</html><!-- withdraw.php -->
<form action="process_withdraw.php" method="POST">
    <label>Method:</label>
    <select name="method">
        <option value="bkash">bKash</option>
        <option value="nagad">Nagad</option>
        <option value="rocket">Rocket</option>
    </select>
    
    <label>Account Number:</label>
    <input type="text" name="number" required>
    
    <label>Amount:</label>
    <input type="number" name="amount" min="100" required>
    
    <button type="submit" class="btn">Withdraw Now</button>
</form>// ইউজারের ব্যালেন্স আপডেট
mysqli_query($conn, "UPDATE users SET balance = balance + $commission WHERE id = '$user_id'");
// ট্রানজেকশন হিস্ট্রিতে রেকর্ড যোগ
mysqli_query($conn, "INSERT INTO transactions (user_id, type, amount) VALUES ('$user_id', 'commission', '$commission')");
