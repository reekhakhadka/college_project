<?php
/* ================= DATABASE CONNECTION ================= */
$host = "localhost";
$db   = "poisoo_db";
$user = "root";
$pass = "";

try {
    $pdo = new PDO("mysql:host=$host;dbname=$db", $user, $pass);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    die("Database connection failed");
}

/* ================= DASHBOARD DATA ================= */
$totalIncome = $pdo->query(
    "SELECT IFNULL(SUM(amount),0) FROM transactions WHERE type='income'"
)->fetchColumn();

$totalExpense = $pdo->query(
    "SELECT IFNULL(SUM(amount),0) FROM transactions WHERE type='expense'"
)->fetchColumn();

$balance = $totalIncome - $totalExpense;

/* ================= RECENT TRANSACTIONS ================= */
$transactions = $pdo->query(
    "SELECT * FROM transactions ORDER BY created_at DESC LIMIT 5"
)->fetchAll(PDO::FETCH_ASSOC);
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Income Expense Dashboard</title>
    <link rel="stylesheet" href="css/dashboard.css">
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
</head>
<body>

<div class="app">

    <!-- SIDEBAR -->
    <aside class="sidebar">
        <h2 class="logo">Poisoo</h2>
        <nav>
            <a class="active">Dashboard</a>
            <a>Add Income</a>
            <a>Add Expense</a>
            <a>Add Category</a>
            <a>Overview</a>
            <a>Security</a>
        </nav>
    </aside>

    <!-- MAIN -->
    <main class="main">

        <!-- TOP BAR -->
        <header class="topbar">
            <input type="text" placeholder="Search...">
            <div class="user-menu">
                <img src="https://i.pravatar.cc/40" class="avatar" onclick="toggleDropdown()">
                <div class="dropdown" id="dropdown">
                    <button onclick="logout()">Logout</button>
                </div>
            </div>
        </header>

        <!-- DASHBOARD -->
        <section class="dashboard">

            <!-- SUMMARY CARDS -->
            <div class="cards">
                <div class="card">
                    <h4>Balance</h4>
                    <p>Rs.<?= number_format($balance) ?></p>
                </div>
                <div class="card">
                    <h4>Total Income</h4>
                    <p>Rs.<?= number_format($totalIncome) ?></p>
                </div>
                <div class="card">
                    <h4>Total Expense</h4>
                    <p>Rs.<?= number_format($totalExpense) ?></p>
                </div>
                <div class="card">
                    <h4>Savings</h4>
                    <p>Rs.<?= number_format($balance) ?></p>
                </div>
            </div>

            <!-- CHART ROW -->
            <div class="grid">
                <div class="box">
                    <h3>Revenue Report</h3>
                    <canvas id="barChart"></canvas>
                </div>

                <div class="box">
                    <h3>Expense Ratio</h3>
                    <canvas id="donutChart"></canvas>
                </div>
            </div>

            <!-- BOTTOM ROW -->
            <div class="grid">
                <div class="box">
                    <h3>Weekly Earnings</h3>
                    <canvas id="lineChart"></canvas>
                </div>

                <div class="box">
                    <h3>Recent Transactions</h3>
                    <ul class="transactions">
                        <?php foreach ($transactions as $t): ?>
                            <li>
                                <span><?= htmlspecialchars($t['category']) ?></span>
                                <span class="<?= $t['type']=='income' ? 'green' : 'red' ?>">
                                    <?= $t['type']=='income' ? '+' : '-' ?>Rs.<?= $t['amount'] ?>
                                </span>
                            </li>
                        <?php endforeach; ?>
                    </ul>
                </div>
            </div>

        </section>
    </main>
</div>

<script>
/* DROPDOWN */
function toggleDropdown() {
    const d = document.getElementById("dropdown");
    d.style.display = d.style.display === "block" ? "none" : "block";
}

document.addEventListener("click", e => {
    if (!e.target.closest(".user-menu")) {
        document.getElementById("dropdown").style.display = "none";
    }
});

/* LOGOUT */
function logout() {
    alert("Logged out");
}

/* BAR CHART */
new Chart(barChart, {
    type: "bar",
    data: {
        labels: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep"],
        datasets: [
            {
                label: "Income",
                data: [250,220,180,200,260,300,270,280,150],
                backgroundColor: "#6c63ff"
            },
            {
                label: "Expense",
                data: [-120,-140,-160,-130,-150,-170,-160,-180,-140],
                backgroundColor: "#ff8a65"
            }
        ]
    }
});

/* DONUT */
new Chart(donutChart, {
    type: "doughnut",
    data: {
        labels: ["Used","Remaining"],
        datasets: [{
            data: [<?= $totalExpense ?>, <?= max($balance,0) ?>],
            backgroundColor: ["#6c63ff","#e0e0e0"]
        }]
    },
    options: { cutout: "70%" }
});

/* LINE */
new Chart(lineChart, {
    type: "line",
    data: {
        labels: ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],
        datasets: [{
            label: "Earnings",
            data: [120,200,150,100,250,180,300],
            borderColor: "#6c63ff",
            tension: 0.4
        }]
    }
});
</script>

</body>
</html>
