<?php
session_start();
require_once "poisoo.php"; // your DB connection

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $email = trim($_POST["email"]);
    $password = trim($_POST["password"]);

    if (empty($email) || empty($password)) {
        $_SESSION['login_error'] = "All fields are required.";
        header("Location: Login.php");
        exit();
    }

    $stmt = $conn->prepare("SELECT id, username, password FROM users WHERE email = ?");
    $stmt->bind_param("s", $email);
    $stmt->execute();
    $result = $stmt->get_result();

    if ($result->num_rows === 1) {
        $user = $result->fetch_assoc();
        if (password_verify($password, $user["password"])) {
            session_regenerate_id(true);
            $_SESSION["user_id"] = $user["id"];
            $_SESSION["username"] = $user["username"];
            header("Location: dashboard.php"); // or React app route
            exit();
        } else {
            $_SESSION['login_error'] = "Invalid password";
            header("Location: Login.php");
            exit();
        }
    } else {
        $_SESSION['login_error'] = "User not found";
        header("Location: Login.php");
        exit();
    }
}
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Sign In - Poisoo</title>
   <link rel="stylesheet" href="css/stylelogin.css">
</head>
<body>
    <div class="container">
        <div class="left-panel">
            <div class="logo-section">
                <div class="logo">🚀 Poisoo</div>
            </div>

            <div class="stats-section">
                <h2 class="welcome-text">Welcome to Poisoo! 👋🏻</h2>
                <p class="welcome-subtitle">Please sign-in to your account and start the adventure</p>

                <div class="stats-grid">
                    <div class="stat-card">
                        <div class="stat-label">Profit</div>
                        <div class="stat-value">624k</div>
                        <div class="stat-change positive">
                            <span>↑</span>
                            <span>+8.24%</span>
                        </div>
                        <div class="stat-label" style="margin-top: 0.5rem; opacity: 0.8;">Last Month</div>
                    </div>

                    <div class="stat-card">
                        <div class="stat-label">Expenses</div>
                        <div class="stat-value">124k</div>
                        <div class="stat-change positive">
                            <span>↑</span>
                            <span>+12.6%</span>
                        </div>
                        <div class="stat-label" style="margin-top: 0.5rem; opacity: 0.8;">Last week</div>
                    </div>
                </div>
            </div>
        </div>

        <div class="right-panel">
            <div class="form-header">
                <?php
if (isset($_SESSION['login_error'])) {
    echo "<p style='color:red; margin-top:10px;'>" . $_SESSION['login_error'] . "</p>";
    unset($_SESSION['login_error']);
}
?>

                <h1 class="form-title">Welcome Back! 🎯</h1>
                <p class="form-subtitle">Sign in to continue your journey</p>
            </div>

           <form id="signinForm" method="POST" action="">
    <div class="form-group">
        <label class="form-label">Email</label>
        <input 
            type="email" 
            class="form-input" 
            name="email" 
            placeholder="Enter your email"
            required
        >
    </div>

    <div class="form-group">
        <label class="form-label">Password</label>
        <div class="password-wrapper">
            <input 
                type="password" 
                class="form-input" 
                name="password" 
                id="password" 
                placeholder="············" 
                required
            >
            <span class="toggle-password" onclick="togglePassword()">👁️</span>
        </div>
    </div>

    <div class="form-footer">
        <div class="checkbox-group">
            <input type="checkbox" class="checkbox-input" id="remember" name="remember">
         
            <label class="checkbox-label" for="remember">Remember Me</label>
        </div>
        <a href="#" class="forgot-link">Forgot Password?</a>
    </div>

    <button type="submit" class="submit-btn">Login</button>
</form>

            <p class="signup-link">
                New on our platform? <a href="#">Create an account</a>
            </p>

            <div class="divider">or</div>

            <div class="social-buttons">
                <button class="social-btn">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="#4285F4">
                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                    </svg>
                    Google
                </button>

                <button class="social-btn">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="#1877F2">
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                    Facebook
                </button>
            </div>
        </div>
    </div>

    <script>
        function togglePassword() {
            const passwordInput = document.getElementById('password');
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
        }

        
        document.querySelectorAll('.social-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const provider = e.currentTarget.textContent.trim();
                alert(`Sign in with ${provider} - Coming soon! 🚀`);
            });
        });

        document.querySelector('.forgot-link').addEventListener('click', (e) => {
            e.preventDefault();
            alert('Password reset link will be sent to your email! 📧');
        });
    </script>
</body>
</html>