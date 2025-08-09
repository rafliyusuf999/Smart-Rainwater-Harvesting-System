<!DOCTYPE html>
<html lang="id">
<head>
    
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>IoT Air Hujan - Dashboard</title>
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" rel="stylesheet">
    <script src="https://cdnjs.cloudflare.com/ajax/libs/Chart.js/3.9.1/chart.min.js"></script>
    
    <!-- Firebase SDK v9 Modular - PERBAIKAN UTAMA -->
    <script type="module">
        import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.3.1/firebase-app.js';
        import { getDatabase, ref, onValue, set, update, serverTimestamp, onDisconnect } from 'https://www.gstatic.com/firebasejs/10.3.1/firebase-database.js';
        
        // Export ke global scope untuk compatibility
        window.firebase = {
            initializeApp,
            getDatabase,
            ref,
            onValue,
            set,
            update,
            serverTimestamp,
            onDisconnect
        };
    </script>
    
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Inter', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f0f23 100%);
            min-height: 100vh;
            color: #e2e8f0;
            overflow-x: hidden;
            padding-top: 80px;
        }

        /* Loading Screen */
        .loading-screen {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f0f23 100%);
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            z-index: 9999;
            transition: opacity 0.5s ease;
        }

        .loading-screen.hidden {
            opacity: 0;
            pointer-events: none;
        }

        .spinner {
            width: 50px;
            height: 50px;
            border: 4px solid rgba(255, 255, 255, 0.3);
            border-top: 4px solid #3498db;
            border-radius: 50%;
            animation: spin 1s linear infinite;
            margin-bottom: 1rem;
        }

        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }

        .loading-text {
            color: #fff;
            font-size: 1.2rem;
            margin-bottom: 0.5rem;
        }

        .loading-subtext {
            color: rgba(255, 255, 255, 0.7);
            font-size: 0.9rem;
        }

        /* Access Denied Screen */
        .access-denied {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f0f23 100%);
            display: none;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            z-index: 9998;
            text-align: center;
            padding: 2rem;
        }

        .access-denied.show {
            display: flex;
        }

        .access-denied .icon {
            font-size: 4rem;
            color: #ef4444;
            margin-bottom: 1rem;
        }

        .access-denied h1 {
            font-size: 2rem;
            color: #fff;
            margin-bottom: 1rem;
        }

        .access-denied p {
            color: rgba(255, 255, 255, 0.7);
            margin-bottom: 2rem;
            max-width: 500px;
        }

        .redirect-btn {
            background: linear-gradient(135deg, #3498db, #2980b9);
            color: white;
            padding: 1rem 2rem;
            border: none;
            border-radius: 10px;
            font-size: 1rem;
            font-weight: 600;
            cursor: pointer;
            text-decoration: none;
            display: inline-block;
            transition: all 0.3s ease;
        }

        .redirect-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 8px 25px rgba(52, 152, 219, 0.3);
        }

        /* Firebase Status Indicator */
        .firebase-status {
            position: fixed;
            top: 90px;
            right: 20px;
            padding: 0.5rem 1rem;
            border-radius: 20px;
            font-size: 0.8rem;
            font-weight: 600;
            z-index: 1000;
            transition: all 0.3s ease;
        }

        .firebase-connected {
            background: rgba(16, 185, 129, 0.2);
            color: #10b981;
            border: 1px solid rgba(16, 185, 129, 0.3);
        }

        .firebase-disconnected {
            background: rgba(239, 68, 68, 0.2);
            color: #ef4444;
            border: 1px solid rgba(239, 68, 68, 0.3);
        }

        .firebase-loading {
            background: rgba(245, 158, 11, 0.2);
            color: #f59e0b;
            border: 1px solid rgba(245, 158, 11, 0.3);
        }

        .navbar {
            background: rgba(15, 15, 35, 0.95);
            backdrop-filter: blur(20px);
            box-shadow: 0 4px 30px rgba(0, 0, 0, 0.3);
            position: fixed;
            top: 0;
            width: 100%;
            height: 80px;
            z-index: 1000;
            border-bottom: 1px solid rgba(255, 255, 255, 0.1);
            display: flex;
            align-items: center;
        }

        .nav-container {
            display: flex;
            justify-content: space-between;
            align-items: center;
            max-width: 1400px;
            margin: 0 auto;
            padding: 0 2rem;
            width: 100%;
            height: 100%;
        }

        .logo {
            font-size: 1.8rem;
            font-weight: 700;
            background: linear-gradient(135deg, #4f46e5, #06b6d4);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            display: flex;
            align-items: center;
            gap: 0.8rem;
        }

        .nav-right {
            display: flex;
            align-items: center;
            gap: 2rem;
        }

        .nav-links {
            display: flex;
            gap: 1rem;
            list-style: none;
        }

        .nav-links a {
            text-decoration: none;
            color: #94a3b8;
            font-weight: 500;
            padding: 0.75rem 1.5rem;
            border-radius: 12px;
            transition: all 0.3s ease;
            font-size: 0.95rem;
            position: relative;
            overflow: hidden;
        }

        .nav-links a::before {
            content: '';
            position: absolute;
            top: 0;
            left: -100%;
            width: 100%;
            height: 100%;
            background: linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent);
            transition: left 0.5s;
        }

        .nav-links a:hover::before {
            left: 100%;
        }

        .nav-links a:hover, .nav-links a.active {
            background: linear-gradient(135deg, #4f46e5, #06b6d4);
            color: white;
            transform: translateY(-2px);
            box-shadow: 0 8px 25px rgba(79, 70, 229, 0.3);
        }

        .user-info {
            display: flex;
            align-items: center;
            gap: 1rem;
            color: #e2e8f0;
            font-size: 0.9rem;
        }

        .logout-btn {
            background: rgba(239, 68, 68, 0.2);
            border: 1px solid rgba(239, 68, 68, 0.5);
            color: #ef4444;
            padding: 0.5rem 1rem;
            border-radius: 8px;
            cursor: pointer;
            transition: all 0.3s ease;
            text-decoration: none;
            font-size: 0.9rem;
        }

        .logout-btn:hover {
            background: rgba(239, 68, 68, 0.3);
            transform: translateY(-2px);
        }

        .hamburger {
            display: none;
            flex-direction: column;
            cursor: pointer;
            padding: 0.5rem;
        }

        .hamburger span {
            width: 25px;
            height: 3px;
            background: #e2e8f0;
            margin: 3px 0;
            transition: 0.3s;
        }

        .container {
            max-width: 1400px;
            margin: 0 auto;
            padding: 2rem;
        }

        .header {
            text-align: center;
            margin-bottom: 3rem;
        }

        .header h1 {
            font-size: clamp(2rem, 5vw, 3rem);
            margin-bottom: 1rem;
            background: linear-gradient(135deg, #f8fafc, #cbd5e1);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            font-weight: 800;
        }

        .header p {
            color: #94a3b8;
            font-size: 1.2rem;
            max-width: 600px;
            margin: 0 auto;
        }

        .datetime {
            background: rgba(15, 15, 35, 0.8);
            backdrop-filter: blur(20px);
            padding: 1.5rem;
            border-radius: 20px;
            margin-bottom: 2rem;
            text-align: center;
            font-size: 1.3rem;
            border: 1px solid rgba(255, 255, 255, 0.1);
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
        }

        .system-status {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 1.5rem;
            margin-bottom: 3rem;
        }

        .status-card {
            background: rgba(15, 15, 35, 0.8);
            backdrop-filter: blur(20px);
            padding: 1.5rem;
            border-radius: 20px;
            border: 1px solid rgba(255, 255, 255, 0.1);
            display: flex;
            align-items: center;
            gap: 1rem;
            transition: all 0.3s ease;
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
        }

        .status-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 15px 40px rgba(0, 0, 0, 0.4);
        }

        .led-indicator {
            width: 20px;
            height: 20px;
            border-radius: 50%;
            position: relative;
        }

        .led-active {
            background: #10b981;
            box-shadow: 0 0 20px #10b981, 0 0 40px #10b981;
            animation: pulse-green 2s infinite;
        }

        .led-inactive {
            background: #ef4444;
            box-shadow: 0 0 20px #ef4444, 0 0 40px #ef4444;
            animation: pulse-red 2s infinite;
        }

        @keyframes pulse-green {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.6; }
        }

        @keyframes pulse-red {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.4; }
        }

        .sensor-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
            gap: 2rem;
            margin-bottom: 3rem;
        }

        .sensor-card {
            background: rgba(15, 15, 35, 0.9);
            backdrop-filter: blur(20px);
            border-radius: 24px;
            padding: 2rem;
            border: 1px solid rgba(255, 255, 255, 0.1);
            transition: all 0.4s ease;
            position: relative;
            overflow: hidden;
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
            display: flex;
            flex-direction: column;
        }

        .sensor-card::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            height: 4px;
            background: linear-gradient(90deg, #4f46e5, #06b6d4, #10b981);
            background-size: 300% 100%;
            animation: gradient-shift 3s ease infinite;
        }

        @keyframes gradient-shift {
            0%, 100% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
        }

        .sensor-card:hover {
            transform: translateY(-8px) scale(1.02);
            box-shadow: 0 20px 50px rgba(0, 0, 0, 0.4);
            border-color: rgba(255, 255, 255, 0.2);
        }
        
        .sensor-card .sensor-header {
            display: flex;
            align-items: center;
            gap: 1.5rem;
            margin-bottom: 1.5rem;
        }

        .sensor-card .sensor-icon {
            font-size: 2.5rem;
            width: 70px;
            height: 70px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 20px;
            background: linear-gradient(135deg, #4f46e5, #06b6d4);
            color: white;
            box-shadow: 0 8px 25px rgba(79, 70, 229, 0.3);
        }

        .sensor-card .sensor-title {
            font-size: 1.3rem;
            font-weight: 600;
            color: #f1f5f9;
        }

        .sensor-card .sensor-value {
            font-size: 3rem;
            font-weight: 800;
            text-align: center;
            margin: 1.5rem 0;
            background: linear-gradient(135deg, #4f46e5, #06b6d4);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
        }

        .sensor-card .sensor-unit {
            text-align: center;
            color: #94a3b8;
            font-size: 1rem;
            margin-bottom: 1rem;
        }

        .progress-container {
            margin: 1.5rem 0;
        }

        .progress-bar {
            width: 100%;
            height: 12px;
            background: rgba(30, 41, 59, 0.8);
            border-radius: 20px;
            overflow: hidden;
            position: relative;
        }

        .progress-fill {
            height: 100%;
            background: linear-gradient(90deg, #4f46e5, #06b6d4, #10b981);
            border-radius: 20px;
            transition: width 0.8s ease;
            position: relative;
            background-size: 300% 100%;
            animation: progress-shimmer 2s ease infinite;
        }

        @keyframes progress-shimmer {
            0%, 100% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
        }

        .rain-status {
            text-align: center;
            padding: 1.5rem;
            border-radius: 16px;
            font-weight: 700;
            margin: 1.5rem 0;
            font-size: 1.1rem;
            position: relative;
            overflow: hidden;
        }

        .rain-yes {
            background: linear-gradient(135deg, #3b82f6, #1d4ed8);
            color: white;
            animation: rain-glow 2s ease infinite;
        }

        .rain-no {
            background: linear-gradient(135deg, #64748b, #475569);
            color: white;
        }

        @keyframes rain-glow {
            0%, 100% { box-shadow: 0 0 20px rgba(59, 130, 246, 0.3); }
            50% { box-shadow: 0 0 30px rgba(59, 130, 246, 0.6); }
        }

        .mode-indicator {
            display: inline-block;
            padding: 1rem 2rem;
            border-radius: 16px;
            font-weight: 700;
            text-align: center;
            font-size: 1.1rem;
            transition: all 0.3s ease;
        }

        .mode-auto {
            background: linear-gradient(135deg, #10b981, #059669);
            color: white;
            box-shadow: 0 8px 25px rgba(16, 185, 129, 0.3);
        }

        .mode-manual {
            background: linear-gradient(135deg, #f59e0b, #d97706);
            color: white;
            box-shadow: 0 8px 25px rgba(245, 158, 11, 0.3);
        }

        .weather-icon {
            font-size: 4rem;
            text-align: center;
            margin: 1.5rem 0;
            animation: float 3s ease-in-out infinite;
        }

        @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-10px); }
        }

        .sunny { 
            color: #fbbf24;
            filter: drop-shadow(0 0 20px rgba(251, 191, 36, 0.3));
        }
        
        .rainy { 
            color: #3b82f6;
            filter: drop-shadow(0 0 20px rgba(59, 130, 246, 0.3));
        }

        .water-quality-indicator {
            text-align: center;
            margin: 1.5rem 0;
            flex-grow: 1;
            display: flex;
            flex-direction: column;
            justify-content: center;
        }

        .quality-status {
            padding: 1rem 1.5rem;
            border-radius: 16px;
            font-weight: 700;
            font-size: 1.1rem;
            margin-bottom: 1rem;
            text-transform: uppercase;
        }

        .quality-excellent {
            background: linear-gradient(135deg, #10b981, #059669);
            color: white;
            box-shadow: 0 8px 25px rgba(16, 185, 129, 0.3);
        }

        .quality-good {
            background: linear-gradient(135deg, #22c55e, #16a34a);
            color: white;
            box-shadow: 0 8px 25px rgba(34, 197, 94, 0.3);
        }

        .quality-fair {
            background: linear-gradient(135deg, #f59e0b, #d97706);
            color: white;
            box-shadow: 0 8px 25px rgba(245, 158, 11, 0.3);
        }

        .quality-poor {
            background: linear-gradient(135deg, #ef4444, #dc2626);
            color: white;
            box-shadow: 0 8px 25px rgba(239, 68, 68, 0.3);
        }

        .quality-score {
            font-size: 2.5rem;
            font-weight: 800;
            background: linear-gradient(135deg, #4f46e5, #06b6d4);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            margin-bottom: 1rem;
        }

        .usage-indicators {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
            gap: 0.8rem;
            margin-top: 1.5rem;
        }

        .usage-item {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 0.5rem;
            padding: 0.8rem 1rem;
            border-radius: 12px;
            font-size: 0.9rem;
            font-weight: 600;
            transition: all 0.3s ease;
        }

        .usage-safe {
            background: rgba(16, 185, 129, 0.2);
            color: #10b981;
            border: 1px solid rgba(16, 185, 129, 0.3);
        }

        .usage-caution {
            background: rgba(245, 158, 11, 0.2);
            color: #f59e0b;
            border: 1px solid rgba(245, 158, 11, 0.3);
        }

        .usage-unsafe {
            background: rgba(239, 68, 68, 0.2);
            color: #ef4444;
            border: 1px solid rgba(239, 68, 68, 0.3);
        }

        .usage-item:hover {
            transform: translateY(-2px);
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
        }

        .usage-item i {
            font-size: 1.2rem;
        }

        .statistics {
            background: rgba(15, 15, 35, 0.9);
            backdrop-filter: blur(20px);
            border-radius: 24px;
            padding: 2.5rem;
            margin-top: 3rem;
            border: 1px solid rgba(255, 255, 255, 0.1);
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
        }

        .stats-title {
            text-align: center;
            font-size: 2rem;
            font-weight: 700;
            margin-bottom: 2rem;
            background: linear-gradient(135deg, #f8fafc, #cbd5e1);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
        }

        .stats-content {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 3rem;
            align-items: start;
        }

        .stats-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 1.5rem;
        }

        .stat-item {
            text-align: center;
            padding: 1.5rem;
            background: rgba(30, 41, 59, 0.5);
            border-radius: 16px;
            transition: all 0.3s ease;
            border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .stat-item:hover {
            transform: translateY(-3px);
            background: rgba(30, 41, 59, 0.8);
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        }

        .stat-value {
            font-size: 2rem;
            font-weight: 800;
            background: linear-gradient(135deg, #4f46e5, #06b6d4);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
        }

        .stat-label {
            font-size: 0.95rem;
            color: #94a3b8;
            margin-top: 0.5rem;
            font-weight: 500;
        }

        .chart-container {
            position: relative;
            height: 300px;
            background: rgba(30, 41, 59, 0.3);
            border-radius: 16px;
            padding: 1rem;
        }

        .rain-animation {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: -1;
            overflow: hidden;
        }

        .raindrop {
            position: absolute;
            background: linear-gradient(to bottom, rgba(59, 130, 246, 0.8), rgba(59, 130, 246, 0.3));
            width: 2px;
            border-radius: 0 0 50% 50%;
            animation: fall-rain linear infinite;
        }

        .raindrop::before {
            content: '';
            position: absolute;
            top: -5px;
            left: 50%;
            transform: translateX(-50%);
            width: 6px;
            height: 6px;
            background: rgba(59, 130, 246, 0.6);
            border-radius: 50%;
        }

        @keyframes fall-rain {
            0% {
                transform: translateY(-100px) rotate(10deg);
                opacity: 0;
            }
            10% {
                opacity: 1;
            }
            90% {
                opacity: 1;
            }
            100% {
                transform: translateY(100vh) rotate(10deg);
                opacity: 0;
            }
        }

        .lightning {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(255, 255, 255, 0.1);
            opacity: 0;
            pointer-events: none;
            z-index: -1;
        }

        .lightning.flash {
            animation: lightning-flash 0.3s ease;
        }

        @keyframes lightning-flash {
            0%, 100% { opacity: 0; }
            50% { opacity: 1; }
        }

        .loading {
            display: inline-block;
            width: 24px;
            height: 24px;
            border: 3px solid rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            border-top-color: #4f46e5;
            animation: spin 1s ease-in-out infinite;
        }

        /* Mobile Responsive */
        @media (max-width: 1200px) {
             .stats-content {
                grid-template-columns: 1fr;
                gap: 2rem;
            }
        }
        
        @media (max-width: 768px) {
            body {
                padding-top: 80px;
            }

            .firebase-status {
                top: 90px;
                right: 10px;
                font-size: 0.7rem;
                padding: 0.4rem 0.8rem;
            }

            .hamburger {
                display: flex;
            }

            .nav-links {
                position: fixed;
                top: 80px;
                left: -100%;
                width: 100%;
                height: calc(100vh - 80px);
                background: rgba(15, 15, 35, 0.98);
                backdrop-filter: blur(20px);
                flex-direction: column;
                justify-content: flex-start;
                padding: 2rem;
                transition: left 0.3s ease;
                z-index: 999;
            }

            .nav-links.active {
                left: 0;
            }

            .nav-links a {
                width: 100%;
                text-align: center;
                padding: 1rem;
                margin: 0.5rem 0;
            }

            .nav-right {
                flex-direction: column;
                gap: 1rem;
            }

            .container {
                padding: 1rem;
            }

            .sensor-grid {
                grid-template-columns: 1fr;
                gap: 1.5rem;
            }

            .system-status {
                grid-template-columns: 1fr;
                gap: 1rem;
            }

            .chart-container {
                height: 250px;
            }

            .sensor-value {
                font-size: 2.5rem;
            }

            .header h1 {
                font-size: 2rem;
            }
        }

        @media (max-width: 480px) {
            .nav-container {
                padding: 0 1rem;
            }

            .sensor-card {
                padding: 1.5rem;
            }
            
            #qualityCardInStats {
                 padding: 1.5rem;
            }

            .statistics {
                padding: 1.5rem;
            }

            .stats-grid {
                grid-template-columns: 1fr;
            }
        }

        /* Dark scrollbar */
        ::-webkit-scrollbar {
            width: 8px;
        }

        ::-webkit-scrollbar-track {
            background: #1a1a2e;
        }

        ::-webkit-scrollbar-thumb {
            background: linear-gradient(135deg, #4f46e5, #06b6d4);
            border-radius: 4px;
        }

        ::-webkit-scrollbar-thumb:hover {
            background: linear-gradient(135deg, #3b38d6, #0891b2);
        }
    </style>
      
</head>
<body>
    <!-- Loading Screen -->
    <div class="loading-screen" id="loadingScreen">
        <div class="spinner"></div>
        <div class="loading-text">Memuat Dashboard</div>
        <div class="loading-subtext">Menghubungkan ke Firebase...</div>
    </div>

    <!-- Access Denied Screen -->
    <div class="access-denied" id="accessDenied">
        <div class="icon">
            <i class="fas fa-lock"></i>
        </div>
        <h1>Akses Ditolak</h1>
        <p>Anda belum login atau sesi telah berakhir. Silakan login terlebih dahulu untuk mengakses dashboard.</p>
        <a href="login.html" class="redirect-btn">
            <i class="fas fa-sign-in-alt"></i> Login Sekarang
        </a>
    </div>

    <!-- Firebase Status Indicator -->
    <div class="firebase-status firebase-loading" id="firebaseStatus">
        <i class="fas fa-circle-notch fa-spin"></i> Menghubungkan Firebase...
    </div>

    <nav class="navbar">
        <div class="nav-container">
            <div class="logo">
                <i class="fas fa-cloud-rain"></i>
                IoT Air Hujan
            </div>
            <div class="hamburger" onclick="toggleMobileMenu()">
                <span></span>
                <span></span>
                <span></span>
            </div>
            <div class="nav-right">
                <ul class="nav-links" id="navLinks">
                    <li><a href="index.html" class="active"><i class="fas fa-tachometer-alt"></i> Dashboard</a></li>
                    <li><a href="kontrol.html"><i class="fas fa-sliders-h"></i> Kontrol</a></li>
                    <li><a href="report.html"><i class="fas fa-chart-line"></i> Laporan</a></li>
                </ul>
                <div class="user-info">
                    <span id="userDisplay">Loading...</span>
                    <a href="#" class="logout-btn" id="logoutBtn">
                        <i class="fas fa-sign-out-alt"></i> Logout
                    </a>
                </div>
            </div>
        </div>
    </nav>

    <div class="rain-animation" id="rainAnimation"></div>
    <div class="lightning" id="lightning"></div>

    <div class="container">
        <div class="header">
            <h1><i class="fas fa-cloud-rain"></i> Monitoring Data Sensor</h1>
            <p>Sistem Pemantauan Kualitas Air Hujan Real-time dengan Teknologi IoT</p>
        </div>

        <div class="datetime" id="datetime">
            <div class="loading"></div> Memuat waktu sistem...
        </div>

        <div class="system-status">
            <div class="status-card">
                <div class="led-indicator led-active" id="systemLed"></div>
                <div>
                    <div style="font-weight: 600; font-size: 1.1rem;" id="systemStatus">Sistem Aktif</div>
                    <div style="color: #94a3b8; font-size: 0.9rem;">Status Operasional</div>
                </div>
            </div>
            <div class="status-card">
                <i class="fas fa-wifi" style="font-size: 1.5rem; color: #10b981;"></i>
                <div>
                    <div style="font-weight: 600; font-size: 1.1rem;" id="connectionStatus">Terhubung</div>
                    <div style="color: #94a3b8; font-size: 0.9rem;">Koneksi ESP32</div>
                </div>
            </div>
            <div class="status-card">
                <i class="fas fa-database" style="font-size: 1.5rem; color: #06b6d4;"></i>
                <div>
                    <div style="font-weight: 600; font-size: 1.1rem;" id="dbStatus">Normal</div>
                    <div style="color: #94a3b8; font-size: 0.9rem;">Firebase Database</div>
                </div>
            </div>
        </div>

        <div class="sensor-grid">
            <div class="sensor-card">
                <div class="sensor-header">
                    <div class="sensor-icon">
                        <i class="fas fa-thermometer-half"></i>
                    </div>
                    <div class="sensor-title">Suhu Air</div>
                </div>
                <div class="sensor-value" id="tempValue">--</div>
                <div class="sensor-unit">°C (0-100)</div>
                <div class="progress-container">
                    <div class="progress-bar">
                        <div class="progress-fill" id="tempProgress" style="width: 0%"></div>
                    </div>
                </div>
            </div>

            <div class="sensor-card">
                <div class="sensor-header">
                    <div class="sensor-icon">
                        <i class="fas fa-flask"></i>
                    </div>
                    <div class="sensor-title">pH Air</div>
                </div>
                <div class="sensor-value" id="phValue">--</div>
                <div class="sensor-unit">pH (0-14)</div>
                <div class="progress-container">
                    <div class="progress-bar">
                        <div class="progress-fill" id="phProgress" style="width: 0%"></div>
                    </div>
                </div>
            </div>

            <div class="sensor-card">
                <div class="sensor-header">
                    <div class="sensor-icon">
                        <i class="fas fa-eye"></i>
                    </div>
                    <div class="sensor-title">Kekeruhan</div>
                </div>
                <div class="sensor-value" id="turbidityValue">--</div>
                <div class="sensor-unit">NTU (0-100%)</div>
                <div class="progress-container">
                    <div class="progress-bar">
                        <div class="progress-fill" id="turbidityProgress" style="width: 0%"></div>
                    </div>
                </div>
            </div>

            <div class="sensor-card">
                <div class="sensor-header">
                    <div class="sensor-icon">
                        <i class="fas fa-ruler-vertical"></i>
                    </div>
                    <div class="sensor-title">Ketinggian Air</div>
                </div>
                <div class="sensor-value" id="heightValue">--</div>
                <div class="sensor-unit">cm (0-100)</div>
                <div class="progress-container">
                    <div class="progress-bar">
                        <div class="progress-fill" id="heightProgress" style="width: 0%"></div>
                    </div>
                </div>
            </div>

            <div class="sensor-card">
                <div class="sensor-header">
                    <div class="sensor-icon">
                        <i class="fas fa-cloud-rain"></i>
                    </div>
                    <div class="sensor-title">Status Hujan</div>
                </div>
                <div class="weather-icon" id="weatherIcon">
                    <i class="fas fa-sun sunny"></i>
                </div>
                <div class="rain-status rain-no" id="rainStatus">TIDAK HUJAN</div>
            </div>

            <div class="sensor-card">
                <div class="sensor-header">
                    <div class="sensor-icon">
                        <i class="fas fa-cog"></i>
                    </div>
                    <div class="sensor-title">Mode Sistem</div>
                </div>
                <div style="text-align: center; margin: auto 0;">
                    <div class="mode-indicator mode-auto" id="systemMode">
                        <i class="fas fa-robot"></i> OTOMATIS
                    </div>
                </div>
                <div class="sensor-unit" style="margin-top: 1.5rem;">DIP Switch Control</div>
            </div>
        </div>

        <div class="statistics">
            <h2 class="stats-title"><i class="fas fa-chart-bar"></i> Statistik & Grafik Real-time</h2>
            <div class="stats-content">
                <div class="stats-grid">
                    <div class="stat-item">
                        <div class="stat-value" id="avgTemp">--</div>
                        <div class="stat-label">Rata-rata Suhu</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-value" id="maxTemp">--</div>
                        <div class="stat-label">Suhu Maksimal</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-value" id="avgPh">--</div>
                        <div class="stat-label">Rata-rata pH</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-value" id="rainDuration">--</div>
                        <div class="stat-label">Durasi Hujan (menit)</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-value" id="dataCount">--</div>
                        <div class="stat-label">Total Data</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-value" id="lastUpdate">--</div>
                        <div class="stat-label">Update Terakhir</div>
                    </div>
                </div>
                
                <div style="display: flex; flex-direction: column; gap: 2rem;">
                    <div class="chart-container">
                        <canvas id="sensorChart"></canvas>
                    </div>
                    
                    <div class="sensor-card" id="qualityCardInStats">
                         <div class="sensor-header">
                              <div class="sensor-icon">
                                   <i class="fas fa-water"></i>
                              </div>
                              <div class="sensor-title">Kualitas & Rekomendasi</div>
                         </div>
                         <div class="water-quality-indicator" id="waterQualityIndicator">
                              <div class="quality-status quality-good">SANGAT BAIK</div>
                              <div class="quality-score" id="qualityScore">95%</div>
                         </div>
                         <div class="usage-indicators" id="usageIndicators">
                              <div class="usage-item usage-safe">
                                   <i class="fas fa-glass-water"></i>
                                   <span>Minum</span>
                              </div>
                              <div class="usage-item usage-safe">
                                   <i class="fas fa-shower"></i>
                                   <span>Mandi</span>
                              </div>
                              <div class="usage-item usage-safe">
                                   <i class="fas fa-tshirt"></i>
                                   <span>Mencuci</span>
                              </div>
                              <div class="usage-item usage-safe">
                                   <i class="fas fa-utensils"></i>
                                   <span>Masak</span>
                              </div>
                         </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <script>
        // ========================
        // FIREBASE CONFIGURATION - DIPERBAIKI
        // ========================
        
        const firebaseConfig = {
            apiKey: "AIzaSyDmNoBXQQEJA1knUH6DZObcYJESFW98AUk",
            authDomain: "database-web-iot.firebaseapp.com",
            databaseURL: "https://database-web-iot-default-rtdb.firebaseio.com",
            projectId: "database-web-iot",
            storageBucket: "database-web-iot.firebasestorage.app",
            messagingSenderId: "362376640414",
            appId: "1:362376640414:web:b443768fe190eb6c22c88f",
            measurementId: "G-CF936YS0R6"
        };

        // Inisialisasi Firebase
        let app, database, firebaseConnected = false;

        // Firebase Manager - LENGKAP
        const FirebaseManager = {
            async init() {
                try {
                    this.updateStatus('loading', 'Menghubungkan ke Firebase...');
                    
                    // Tunggu sampai firebase module tersedia
                    if (typeof window.firebase === 'undefined') {
                        await new Promise(resolve => {
                            const checkFirebase = () => {
                                if (window.firebase) {
                                    resolve();
                                } else {
                                    setTimeout(checkFirebase, 100);
                                }
                            };
                            checkFirebase();
                        });
                    }

                    // Inisialisasi Firebase dengan API v9
                    app = window.firebase.initializeApp(firebaseConfig);
                    database = window.firebase.getDatabase(app);
                    
                    console.log('Firebase initialized successfully');
                    
                    // Setup connection monitoring dengan timeout
                    const connectionTimeout = setTimeout(() => {
                        this.updateStatus('disconnected', 'Koneksi Firebase timeout');
                        console.error('Firebase connection timeout');
                    }, 10000);

                    // Cek koneksi Firebase
                    const connectedRef = window.firebase.ref(database, '.info/connected');
                    window.firebase.onValue(connectedRef, (snapshot) => {
                        clearTimeout(connectionTimeout);
                        
                        if (snapshot.val() === true) {
                            firebaseConnected = true;
                            this.updateStatus('connected', 'Firebase Terhubung');
                            console.log('Firebase connected successfully');
                            
                            // Mulai listen data real-time
                            this.listenToData();
                        } else {
                            firebaseConnected = false;
                            this.updateStatus('disconnected', 'Firebase Terputus');
                            console.log('Firebase disconnected');
                        }
                    });

                } catch (error) {
                    console.error('Firebase initialization error:', error);
                    this.updateStatus('disconnected', 'Error Firebase: ' + error.message);
                }
            },

            updateStatus(status, message) {
                const statusElement = document.getElementById('firebaseStatus');
                const dbStatusElement = document.getElementById('dbStatus');
                
                statusElement.className = `firebase-status firebase-${status}`;
                
                const icons = {
                    loading: 'fas fa-circle-notch fa-spin',
                    connected: 'fas fa-check-circle',
                    disconnected: 'fas fa-exclamation-circle'
                };
                
                statusElement.innerHTML = `<i class="${icons[status]}"></i> ${message}`;
                
                // Update database status di card
                if (status === 'connected') {
                    dbStatusElement.textContent = 'Terhubung';
                    dbStatusElement.style.color = '#10b981';
                } else if (status === 'disconnected') {
                    dbStatusElement.textContent = 'Terputus';
                    dbStatusElement.style.color = '#ef4444';
                } else {
                    dbStatusElement.textContent = 'Menghubungkan...';
                    dbStatusElement.style.color = '#f59e0b';
                }
            },

            // Kirim data ke Firebase
            async sendData(data) {
                if (!firebaseConnected) {
                    console.error('Firebase not connected, cannot send data');
                    return Promise.reject('Firebase not connected');
                }

                const timestamp = new Date().toISOString();
                const dataWithTimestamp = {
                    ...data,
                    timestamp: timestamp,
                    lastUpdate: Date.now()
                };

                // Kirim data ke path utama
                const updates = {};
                updates['sensor/current'] = dataWithTimestamp;
                updates[`sensor/history/${Date.now()}`] = dataWithTimestamp;

                try {
                    await window.firebase.update(window.firebase.ref(database), updates);
                    return dataWithTimestamp;
                } catch (error) {
                    console.error('Error sending data:', error);
                    throw error;
                }
            },

            // Listen data real-time dari Firebase
            listenToData() {
                // Listen untuk data sensor terbaru
                const sensorRef = window.firebase.ref(database, 'sensor/current');
                window.firebase.onValue(sensorRef, (snapshot) => {
                    const data = snapshot.val();
                    if (data) {
                        console.log('Data received from Firebase:', data);
                        this.processFirebaseData(data);
                    }
                }, (error) => {
                    console.error('Error reading data:', error);
                });

                // Listen untuk kontrol dari web lain (opsional)
                const controlRef = window.firebase.ref(database, 'control');
                window.firebase.onValue(controlRef, (snapshot) => {
                    const controlData = snapshot.val();
                    if (controlData) {
                        console.log('Control data received:', controlData);
                        // Handle control data jika diperlukan
                    }
                });
            },

            // Proses data dari Firebase dan update UI
            processFirebaseData(firebaseData) {
                // Map data Firebase ke format internal
                sensorData.temperature = parseFloat(firebaseData.temperature) || sensorData.temperature;
                sensorData.ph = parseFloat(firebaseData.ph) || sensorData.ph;
                sensorData.turbidity = parseFloat(firebaseData.turbidity) || sensorData.turbidity;
                sensorData.height = parseFloat(firebaseData.height) || sensorData.height;
                sensorData.isRaining = firebaseData.isRaining !== undefined ? firebaseData.isRaining : sensorData.isRaining;
                sensorData.mode = firebaseData.mode || sensorData.mode;
                sensorData.systemActive = firebaseData.systemActive !== undefined ? firebaseData.systemActive : sensorData.systemActive;

                // Update statistik
                this.updateStatistics();
                
                // Update display
                updateSensorDisplay();
                
                // Update last update time
                document.getElementById('lastUpdate').textContent = new Date().toLocaleTimeString('id-ID');
            },

            updateStatistics() {
                // Update statistics berdasarkan data Firebase
                dailyStats.temperatures.push(sensorData.temperature);
                dailyStats.phValues.push(sensorData.ph);
                dailyStats.timestamps.push(new Date().toLocaleTimeString('id-ID'));
                dailyStats.dataCount++;
                
                // Batasi array untuk performa
                if (dailyStats.temperatures.length > 100) {
                    dailyStats.temperatures.shift();
                    dailyStats.phValues.shift();
                    dailyStats.timestamps.shift();
                }
                
                // Hitung statistik
                if (dailyStats.temperatures.length > 0) {
                    dailyStats.avgTemp = dailyStats.temperatures.reduce((a, b) => a + b, 0) / dailyStats.temperatures.length;
                    dailyStats.maxTemp = Math.max(...dailyStats.temperatures);
                    dailyStats.avgPh = dailyStats.phValues.reduce((a, b) => a + b, 0) / dailyStats.phValues.length;
                }
                
                if (sensorData.isRaining) {
                    dailyStats.rainDuration += 3;
                }
            },

            // Manual send test data (untuk testing)
            async sendTestData() {
                const testData = {
                    temperature: Math.round((Math.random() * 40 + 15) * 10) / 10,
                    ph: Math.round((Math.random() * 4 + 5) * 10) / 10,
                    turbidity: Math.round(Math.random() * 80 + 10),
                    height: Math.round(Math.random() * 70 + 15),
                    isRaining: Math.random() > 0.7,
                    mode: Math.random() > 0.8 ? 'manual' : 'auto',
                    systemActive: Math.random() > 0.05
                };

                return this.sendData(testData);
            }
        };

        // Session Management System
        const SessionManager = {
            getSession() {
                const sessionData = sessionStorage.getItem('iot_session');
                if (!sessionData) return null;

                try {
                    const parsed = JSON.parse(sessionData);
                    if (Date.now() > parsed.expires) {
                        this.clearSession();
                        return null;
                    }
                    return parsed;
                } catch (e) {
                    this.clearSession();
                    return null;
                }
            },

            clearSession() {
                sessionStorage.removeItem('iot_session');
                sessionStorage.removeItem('iot_remember');
            },

            isLoggedIn() {
                return this.getSession() !== null;
            }
        };

        // Authentication Check
        function checkAuthentication() {
            const session = SessionManager.getSession();
            
            if (!session) {
                document.getElementById('loadingScreen').classList.add('hidden');
                document.getElementById('accessDenied').classList.add('show');
                return false;
            }

            document.getElementById('userDisplay').textContent = `Halo, ${session.user.username}`;
            return true;
        }

        // Logout function
        function logout() {
            if (confirm('Apakah Anda yakin ingin logout?')) {
                SessionManager.clearSession();
                window.location.href = 'login.html';
            }
        }

        // Data sensor dan grafik
        let sensorData = {
            temperature: 0,
            ph: 7.0,
            turbidity: 0,
            height: 0,
            isRaining: false,
            mode: 'auto',
            systemActive: true,
            waterQuality: {
                overall: 'excellent',
                score: 95,
                usages: {
                    drinking: 'safe',
                    bathing: 'safe',
                    washing: 'safe',
                    cooking: 'safe'
                }
            }
        };

        let dailyStats = {
            avgTemp: 0,
            maxTemp: 0,
            avgPh: 7.0,
            rainDuration: 0,
            dataCount: 0,
            temperatures: [],
            phValues: [],
            timestamps: []
        };

        let rainInterval;
        let sensorChart;

        // Inisialisasi Chart.js
        function initChart() {
            const ctx = document.getElementById('sensorChart').getContext('2d');
            sensorChart = new Chart(ctx, {
                type: 'line',
                data: {
                    labels: [],
                    datasets: [
                        {
                            label: 'Suhu (°C)',
                            data: [],
                            borderColor: '#4f46e5',
                            backgroundColor: 'rgba(79, 70, 229, 0.1)',
                            tension: 0.4,
                            fill: true
                        },
                        {
                            label: 'pH',
                            data: [],
                            borderColor: '#06b6d4',
                            backgroundColor: 'rgba(6, 182, 212, 0.1)',
                            tension: 0.4,
                            fill: true,
                            yAxisID: 'y1'
                        },
                        {
                            label: 'Kekeruhan (%)',
                            data: [],
                            borderColor: '#10b981',
                            backgroundColor: 'rgba(16, 185, 129, 0.1)',
                            tension: 0.4,
                            fill: true
                        }
                    ]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            labels: {
                                color: '#e2e8f0',
                                font: {
                                    size: 12
                                }
                            }
                        }
                    },
                    scales: {
                        x: {
                            ticks: {
                                color: '#94a3b8',
                                maxTicksLimit: 6
                            },
                            grid: {
                                color: 'rgba(148, 163, 184, 0.1)'
                            }
                        },
                        y: {
                            type: 'linear',
                            display: true,
                            position: 'left',
                            ticks: {
                                color: '#94a3b8'
                            },
                            grid: {
                                color: 'rgba(148, 163, 184, 0.1)'
                            },
                            title: {
                                display: true,
                                text: 'Suhu & Kekeruhan',
                                color: '#e2e8f0'
                            }
                        },
                        y1: {
                            type: 'linear',
                            display: true,
                            position: 'right',
                            min: 0,
                            max: 14,
                            ticks: {
                                color: '#94a3b8'
                            },
                            grid: {
                                drawOnChartArea: false,
                            },
                            title: {
                                display: true,
                                text: 'pH',
                                color: '#e2e8f0'
                            }
                        }
                    },
                    interaction: {
                        mode: 'index',
                        intersect: false,
                    },
                    animation: {
                        duration: 1000,
                        easing: 'easeInOutQuart'
                    }
                }
            });
        }

        // Update grafik
        function updateChart() {
            const now = new Date();
            const timeLabel = now.toLocaleTimeString('id-ID', { 
                hour: '2-digit', 
                minute: '2-digit'
            });

            sensorChart.data.labels.push(timeLabel);
            sensorChart.data.datasets[0].data.push(sensorData.temperature);
            sensorChart.data.datasets[1].data.push(sensorData.ph);
            sensorChart.data.datasets[2].data.push(sensorData.turbidity);

            if (sensorChart.data.labels.length > 20) {
                sensorChart.data.labels.shift();
                sensorChart.data.datasets[0].data.shift();
                sensorChart.data.datasets[1].data.shift();
                sensorChart.data.datasets[2].data.shift();
            }

            sensorChart.update('none');
        }

        // Update waktu real-time
        function updateDateTime() {
            const now = new Date();
            const options = {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
                timeZone: 'Asia/Jakarta'
            };
            
            document.getElementById('datetime').innerHTML = 
                `<i class="fas fa-clock"></i> ${now.toLocaleDateString('id-ID', options)} WIB`;
        }

        // Simulasi data sensor (fallback jika Firebase tidak ada data)
        function generateSensorData() {
            const time = Date.now();
            const hour = new Date().getHours();
            
            let baseTemp = 25;
            if (hour >= 6 && hour <= 18) {
                baseTemp += Math.sin((hour - 6) * Math.PI / 12) * 10;
            }
            
            sensorData.temperature = baseTemp + (Math.random() - 0.5) * 8;
            sensorData.ph = 6.5 + (Math.random() - 0.5) * 2;
            sensorData.turbidity = Math.random() * 60 + 10;
            sensorData.height = Math.random() * 70 + 15;
            
            const rainChance = hour >= 14 && hour <= 20 ? 0.4 : 0.1;
            sensorData.isRaining = Math.random() < rainChance;
            
            sensorData.mode = Math.random() > 0.85 ? 'manual' : 'auto';
            sensorData.systemActive = Math.random() > 0.02;

            // Update kualitas air
            updateWaterQuality();

            // Kirim data ke Firebase jika terhubung
            if (firebaseConnected) {
                FirebaseManager.sendData(sensorData).catch(error => {
                    console.error('Error sending data to Firebase:', error);
                });
            }
        }

        // Fungsi untuk menghitung kualitas air
        function updateWaterQuality() {
            let qualityScore = 100;
            let issues = [];

            if (sensorData.ph < 6.0 || sensorData.ph > 9.0) {
                qualityScore -= 30;
                issues.push('pH ekstrem');
            } else if (sensorData.ph < 6.5 || sensorData.ph > 8.5) {
                qualityScore -= 15;
                issues.push('pH kurang optimal');
            }

            if (sensorData.turbidity > 50) {
                qualityScore -= 25;
                issues.push('kekeruhan tinggi');
            } else if (sensorData.turbidity > 20) {
                qualityScore -= 10;
                issues.push('kekeruhan sedang');
            }

            if (sensorData.temperature > 45 || sensorData.temperature < 10) {
                qualityScore -= 15;
                issues.push('suhu ekstrem');
            }

            let overall, usages;
            if (qualityScore >= 90) {
                overall = 'excellent';
                usages = { drinking: 'safe', bathing: 'safe', washing: 'safe', cooking: 'safe' };
            } else if (qualityScore >= 75) {
                overall = 'good';
                usages = { 
                    drinking: sensorData.ph >= 6.5 && sensorData.ph <= 8.5 && sensorData.turbidity < 10 ? 'safe' : 'caution',
                    bathing: 'safe', 
                    washing: 'safe', 
                    cooking: sensorData.turbidity < 20 ? 'safe' : 'caution'
                };
            } else if (qualityScore >= 50) {
                overall = 'fair';
                usages = { 
                    drinking: 'unsafe', 
                    bathing: sensorData.turbidity < 30 ? 'caution' : 'unsafe',
                    washing: 'safe', 
                    cooking: 'unsafe'
                };
            } else {
                overall = 'poor';
                usages = { drinking: 'unsafe', bathing: 'unsafe', washing: 'caution', cooking: 'unsafe' };
            }

            sensorData.waterQuality = {
                overall: overall,
                score: Math.max(qualityScore, 0),
                usages: usages,
                issues: issues
            };
        }

        // Update tampilan sensor
        function updateSensorDisplay() {
            animateCounter('tempValue', sensorData.temperature, 1);
            animateCounter('phValue', sensorData.ph, 1);
            animateCounter('turbidityValue', sensorData.turbidity, 1);
            animateCounter('heightValue', sensorData.height, 1);

            updateProgressBar('tempProgress', sensorData.temperature, 100);
            updateProgressBar('phProgress', sensorData.ph, 14);
            updateProgressBar('turbidityProgress', sensorData.turbidity, 100);
            updateProgressBar('heightProgress', sensorData.height, 100);

            updateRainStatus();
            updateSystemMode();
            updateSystemStatus();
            updateStatistics();
            updateWaterQualityDisplay();
            updateChart();
        }

        // Animasi counter untuk nilai sensor
        function animateCounter(elementId, targetValue, decimals) {
            const element = document.getElementById(elementId);
            const currentValue = parseFloat(element.textContent) || 0;
            const increment = (targetValue - currentValue) / 20;
            let current = currentValue;
            
            const timer = setInterval(() => {
                current += increment;
                if (
                    (increment > 0 && current >= targetValue) ||
                    (increment < 0 && current <= targetValue)
                ) {
                    current = targetValue;
                    clearInterval(timer);
                }
                element.textContent = current.toFixed(decimals);
            }, 50);
        }

        // Update progress bar dengan animasi
        function updateProgressBar(elementId, value, maxValue) {
            const progressBar = document.getElementById(elementId);
            const percentage = Math.min((value / maxValue) * 100, 100);
            
            setTimeout(() => {
                progressBar.style.width = percentage + '%';
            }, 100);
        }

        // Update status hujan dengan efek visual
        function updateRainStatus() {
            const rainStatus = document.getElementById('rainStatus');
            const weatherIcon = document.getElementById('weatherIcon');
            
            if (sensorData.isRaining) {
                rainStatus.textContent = 'SEDANG HUJAN';
                rainStatus.className = 'rain-status rain-yes';
                weatherIcon.innerHTML = '<i class="fas fa-cloud-rain rainy"></i>';
                startRainAnimation();
                
                if (Math.random() < 0.3) {
                    triggerLightning();
                }
            } else {
                rainStatus.textContent = 'TIDAK HUJAN';
                rainStatus.className = 'rain-status rain-no';
                weatherIcon.innerHTML = '<i class="fas fa-sun sunny"></i>';
                stopRainAnimation();
            }
        }

        // Update mode sistem
        function updateSystemMode() {
            const systemMode = document.getElementById('systemMode');
            if (sensorData.mode === 'auto') {
                systemMode.innerHTML = '<i class="fas fa-robot"></i> OTOMATIS';
                systemMode.className = 'mode-indicator mode-auto';
            } else {
                systemMode.innerHTML = '<i class="fas fa-hand-paper"></i> MANUAL';
                systemMode.className = 'mode-indicator mode-manual';
            }
        }

        // Update status sistem
        function updateSystemStatus() {
            const systemLed = document.getElementById('systemLed');
            const systemStatus = document.getElementById('systemStatus');
            const connectionStatus = document.getElementById('connectionStatus');
            
            if (sensorData.systemActive) {
                systemLed.className = 'led-indicator led-active';
                systemStatus.textContent = 'Sistem Aktif';
                connectionStatus.textContent = firebaseConnected ? 'Terhubung' : 'Simulasi';
            } else {
                systemLed.className = 'led-indicator led-inactive';
                systemStatus.textContent = 'Sistem Error';
                connectionStatus.textContent = 'Terputus';
            }
        }

        // Update statistik
        function updateStatistics() {
            document.getElementById('avgTemp').textContent = dailyStats.avgTemp.toFixed(1) + '°C';
            document.getElementById('maxTemp').textContent = dailyStats.maxTemp.toFixed(1) + '°C';
            document.getElementById('avgPh').textContent = dailyStats.avgPh.toFixed(1);
            document.getElementById('rainDuration').textContent = dailyStats.rainDuration;
            document.getElementById('dataCount').textContent = dailyStats.dataCount.toLocaleString();
            document.getElementById('lastUpdate').textContent = new Date().toLocaleTimeString('id-ID');
        }

        // Update tampilan kualitas air
        function updateWaterQualityDisplay() {
            const qualityIndicator = document.getElementById('waterQualityIndicator');
            const qualityStatus = qualityIndicator.querySelector('.quality-status');
            const qualityScore = document.getElementById('qualityScore');
            const usageIndicators = document.getElementById('usageIndicators');

            const quality = sensorData.waterQuality;
            qualityScore.textContent = Math.round(quality.score) + '%';

            qualityStatus.className = 'quality-status quality-' + quality.overall;
            
            const qualityTexts = {
                excellent: 'SANGAT BAIK',
                good: 'BAIK', 
                fair: 'CUKUP',
                poor: 'BURUK'
            };
            qualityStatus.textContent = qualityTexts[quality.overall];

            const usageItems = [
                { key: 'drinking', icon: 'fas fa-glass-water', label: 'Minum' },
                { key: 'bathing', icon: 'fas fa-shower', label: 'Mandi' },
                { key: 'washing', icon: 'fas fa-tshirt', label: 'Mencuci' },
                { key: 'cooking', icon: 'fas fa-utensils', label: 'Masak' }
            ];

            usageIndicators.innerHTML = usageItems.map(item => {
                const status = quality.usages[item.key];
                return `
                    <div class="usage-item usage-${status}">
                        <i class="${item.icon}"></i>
                        <span>${item.label}</span>
                    </div>
                `;
            }).join('');

            if (quality.issues && quality.issues.length > 0) {
                const warningText = 'Masalah: ' + quality.issues.join(', ');
                qualityIndicator.title = warningText;
            }
        }

        // Animasi hujan yang realistis
        function createAdvancedRaindrop() {
            const raindrop = document.createElement('div');
            raindrop.className = 'raindrop';
            
            const size = Math.random() * 3 + 1;
            raindrop.style.width = size + 'px';
            raindrop.style.height = (size * 10) + 'px';
            raindrop.style.left = Math.random() * 100 + '%';
            raindrop.style.animationDuration = (Math.random() * 1 + 0.5) + 's';
            raindrop.style.animationDelay = Math.random() * 0.5 + 's';
            raindrop.style.opacity = Math.random() * 0.7 + 0.3;
            
            document.getElementById('rainAnimation').appendChild(raindrop);
            
            setTimeout(() => {
                if (raindrop.parentNode) {
                    raindrop.remove();
                }
            }, 3000);
        }

        // Efek kilat
        function triggerLightning() {
            const lightning = document.getElementById('lightning');
            lightning.classList.add('flash');
            
            setTimeout(() => {
                lightning.classList.remove('flash');
            }, 300);
        }

        // Kontrol animasi hujan
        function startRainAnimation() {
            if (!rainInterval) {
                rainInterval = setInterval(createAdvancedRaindrop, 50);
            }
        }

        function stopRainAnimation() {
            if (rainInterval) {
                clearInterval(rainInterval);
                rainInterval = null;
                
                setTimeout(() => {
                    document.getElementById('rainAnimation').innerHTML = '';
                }, 2000);
            }
        }

        // Mobile menu toggle
        function toggleMobileMenu() {
            const navLinks = document.getElementById('navLinks');
            const hamburger = document.querySelector('.hamburger');
            
            navLinks.classList.toggle('active');
            hamburger.classList.toggle('active');
        }

        // Fetch data dari Firebase atau simulasi
        async function fetchSensorData() {
            try {
                const loadingElements = document.querySelectorAll('.loading');
                loadingElements.forEach(el => el.style.display = 'inline-block');
                
                // Jika Firebase tidak terhubung, gunakan data simulasi
                if (!firebaseConnected) {
                    console.log('Firebase not connected, using simulated data');
                    await new Promise(resolve => setTimeout(resolve, 800));
                    generateSensorData();
                    updateSensorDisplay();
                }
                // Jika Firebase terhubung, data akan diupdate otomatis via listener
                
                loadingElements.forEach(el => el.style.display = 'none');
                    
            } catch (error) {
                console.error('Error fetching sensor data:', error);
                document.getElementById('dbStatus').textContent = 'Error';
                document.getElementById('connectionStatus').textContent = 'Error';
            }
        }

        // Sistem notifikasi dan alert
        function checkCriticalAlerts() {
            const alerts = [];
            
            if (sensorData.ph < 5.5 || sensorData.ph > 8.5) {
                alerts.push({
                    type: 'critical', 
                    message: `pH air tidak normal: ${sensorData.ph.toFixed(1)}`
                });
            }
            
            if (sensorData.turbidity > 85) {
                alerts.push({
                    type: 'warning', 
                    message: `Kekeruhan tinggi: ${sensorData.turbidity.toFixed(1)}%`
                });
            }
            
            if (sensorData.temperature > 60) {
                alerts.push({
                    type: 'critical', 
                    message: `Suhu terlalu tinggi: ${sensorData.temperature.toFixed(1)}°C`
                });
            }

            if (sensorData.waterQuality.score < 50) {
                alerts.push({
                    type: 'critical',
                    message: `Kualitas air buruk: ${Math.round(sensorData.waterQuality.score)}%`
                });
            } else if (sensorData.waterQuality.score < 75) {
                alerts.push({
                    type: 'warning',
                    message: `Kualitas air perlu perhatian: ${Math.round(sensorData.waterQuality.score)}%`
                });
            }

            const unsafeUsages = Object.entries(sensorData.waterQuality.usages)
                .filter(([key, value]) => value === 'unsafe')
                .map(([key, value]) => {
                    const usageNames = {
                        drinking: 'minum',
                        bathing: 'mandi', 
                        washing: 'mencuci',
                        cooking: 'masak'
                    };
                    return usageNames[key];
                });

            if (unsafeUsages.length > 0) {
                alerts.push({
                    type: 'warning',
                    message: `Air tidak aman untuk: ${unsafeUsages.join(', ')}`
                });
            }
            
            if (!sensorData.systemActive) {
                alerts.push({
                    type: 'critical', 
                    message: 'Sistem tidak aktif!'
                });
            }
            
            if (alerts.length > 0) {
                console.warn('System Alerts:', alerts);
            }
        }

        // Session checker
        function periodicSessionCheck() {
            if (!SessionManager.isLoggedIn()) {
                alert('Sesi Anda telah berakhir. Anda akan dialihkan ke halaman login.');
                window.location.href = 'login.html';
            }
        }

        // Testing functions untuk Firebase (bisa dipanggil dari console)
        window.testFirebase = {
            sendTestData: () => FirebaseManager.sendTestData(),
            checkConnection: () => console.log('Firebase connected:', firebaseConnected),
            getCurrentData: () => console.log('Current sensor data:', sensorData)
        };

        // Inisialisasi aplikasi
        function initApplication() {
            if (!checkAuthentication()) {
                return;
            }

            // Inisialisasi Firebase
            FirebaseManager.init();

            setTimeout(() => {
                document.getElementById('loadingScreen').classList.add('hidden');
            }, 2000);
            
            initChart();
            updateDateTime();
            fetchSensorData();
            
            // Set interval untuk update berkala
            setInterval(updateDateTime, 1000);
            
            // Hanya gunakan interval jika Firebase tidak terhubung
            const dataUpdateInterval = setInterval(() => {
                if (!firebaseConnected) {
                    fetchSensorData();
                }
            }, 5000);
            
            setInterval(checkCriticalAlerts, 5000);
            setInterval(periodicSessionCheck, 60000);
            
            // Event listeners
            document.getElementById('logoutBtn').addEventListener('click', function(e) {
                e.preventDefault();
                logout();
            });
            
            window.addEventListener('resize', () => {
                if (window.innerWidth > 768) {
                    document.getElementById('navLinks').classList.remove('active');
                }
            });

            window.addEventListener('pageshow', function(event) {
                if (event.persisted) {
                    if (!checkAuthentication()) {
                        return;
                    }
                }
            });

            document.addEventListener('visibilitychange', function() {
                if (!document.hidden) {
                    if (!SessionManager.isLoggedIn()) {
                        alert('Sesi Anda telah berakhir. Anda akan dialihkan ke halaman login.');
                        window.location.href = 'login.html';
                    }
                }
            });
            
            // Simulasi data awal untuk grafik
            for (let i = 0; i < 5; i++) {
                setTimeout(() => {
                    if (!firebaseConnected) {
                        generateSensorData();
                        updateChart();
                    }
                }, i * 1000);
            }
            
            console.log('IoT Air Hujan Dashboard with Firebase initialized successfully');
            console.log('Untuk testing Firebase, gunakan: window.testFirebase.sendTestData()');
        }

        // Auto-initialization
        document.addEventListener('DOMContentLoaded', function() {
            const isAuthenticated = checkAuthentication();
            
            if (isAuthenticated) {
                initApplication();
            }
            
            const redirectBtn = document.querySelector('.redirect-btn');
            if (redirectBtn) {
                redirectBtn.addEventListener('click', function(e) {
                    e.preventDefault();
                    window.location.href = 'login.html';
                });
            }
        });

        // Service worker untuk offline support
        if ('serviceWorker' in navigator) {
            window.addEventListener('load', () => {
                navigator.serviceWorker.register('/sw.js')
                    .then(registration => {
                        console.log('SW registered: ', registration);
                    })
                    .catch(registrationError => {
                        console.log('SW registration failed: ', registrationError);
                    });
            });
        }
    </script>
</body>
</html>