agricrewlk-backend/
├── .env                        # Environment variables (SUPABASE_URL, SUPABASE_SERVICE_KEY, PORT) [cite: 90, 239, 240, 241]
├── .gitignore                  # Ignores node_modules and .env
├── package.json                # Project dependencies and scripts
└── src/
    ├── server.js               # Application entry point (starts the Express server) 
    ├── app.js                  # Express app configuration (middleware, routes setup)
    │
    ├── config/                 # Centralized configuration files
    │   └── supabaseClient.js   # Supabase initialization using service role key [cite: 73, 102, 106]
    │
    ├── controllers/            # Route handlers (processing req/res) [cite: 80]
    │   ├── workerController.js [cite: 81]
    │   ├── attendanceController.js [cite: 82]
    │   └── payrollController.js 
    │
    ├── middlewares/            # Custom Express middlewares [cite: 84]
    │   ├── authMiddleware.js   # JWT / Supabase session verification [cite: 85]
    │   ├── roleCheck.js        # Role enforcement (owner vs supervisor) [cite: 86]
    │   └── errorHandler.js     # Global error handling [cite: 87]
    │
    ├── routes/                 # API route definitions [cite: 74]
    │   ├── auth.js             # /api/v1/auth [cite: 75, 209]
    │   ├── workers.js          # /api/v1/workers [cite: 76, 211]
    │   ├── attendance.js       # /api/v1/attendance [cite: 77, 213]
    │   ├── payroll.js          # /api/v1/payroll [cite: 78, 215]
    │   └── estates.js          # /api/v1/estates [cite: 79]
    │
    ├── services/               # Complex business logic isolated from controllers [cite: 88]
    │   └── payrollCalculator.js# Wage computation logic (Gross Pay = Days Present x Daily Rate) [cite: 89, 219]
    │
    ├── validators/             # Input validation schemas (express-validator) 
    │   ├── workerValidator.js 
    │   └── attendanceValidator.js
    │
    └── utils/                  # Reusable helper functions
        └── responseFormatter.js# Standardizes API JSON responses