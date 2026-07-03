# MovieTix - Website Đặt Vé Xem Phim

Hệ thống đặt vé xem phim trực tuyến full-stack: **ReactJS + TypeScript + Redux Toolkit** (frontend), **Node.js + Express + Sequelize** (backend, mô hình MVC), **MySQL 8** (database). Không sử dụng Docker.

## Kiến trúc thư mục

```
Webdatvexemphim/
├── database/
│   └── movie_ticket.sql        # Schema MySQL đầy đủ (khóa chính, khóa ngoại, index)
├── backend/
│   ├── config/db.js             # Kết nối Sequelize -> MySQL
│   ├── models/                  # Sequelize models + associations (MVC - Model)
│   ├── controllers/             # Xử lý nghiệp vụ (MVC - Controller)
│   ├── routes/                  # Định nghĩa API RESTful (MVC - route -> controller)
│   ├── middleware/               # auth, admin, upload, error, rate-limit, validate
│   ├── utils/                    # helpers (JWT, pagination, email, seed...)
│   ├── uploads/                  # Ảnh upload (poster, avatar, banner...)
│   └── server.js                 # Điểm khởi động Express app
└── frontend/
    └── src/
        ├── components/           # common / home / movie / booking / admin
        ├── pages/                 # Trang người dùng + pages/admin (dashboard)
        ├── layouts/               # MainLayout, AdminLayout
        ├── services/              # axios services gọi API
        ├── redux/                 # Redux Toolkit store + slices (auth, booking)
        ├── hooks/                 # useAuth, useDebounce
        ├── types/                 # Shared TypeScript interfaces (models.ts)
        └── App.tsx
```

## Công nghệ sử dụng

- **Frontend**: ReactJS + TypeScript (Vite), React Router DOM, Axios, Bootstrap 5 + Bootstrap Icons, Redux Toolkit, Chart.js (biểu đồ dashboard), React Toastify.
- **Backend**: Node.js, Express, **Sequelize ORM** (MySQL), JWT, bcrypt, multer, dotenv, cors, helmet, express-rate-limit, express-validator.
- **Database**: MySQL 8.

## Yêu cầu hệ thống

- Node.js >= 18
- MySQL >= 8.0
- npm

---

## 1. Cài đặt Database

1. Mở MySQL và tạo database bằng script có sẵn:

   ```bash
   mysql -u root -p --default-character-set=utf8mb4 < database/movie_ticket.sql
   ```

   > Lưu ý: script đã có `SET NAMES utf8mb4;` ở đầu file để tránh lỗi hiển thị sai tiếng Việt (mojibake) khi client MySQL mặc định dùng charset khác (vd. latin1). Vẫn nên thêm cờ `--default-character-set=utf8mb4` cho chắc chắn.

   Script này sẽ tạo database `movie_ticket`, toàn bộ bảng (users, movies, genres, actors, directors, cinemas, rooms, seats, showtimes, bookings, booking_details, reviews, comments, favorites, promotions, banners) cùng khóa chính, khóa ngoại, index và dữ liệu mẫu.

   > Ghi chú: Backend dùng Sequelize và có thể tự động đồng bộ bảng (`sequelize.sync()`) khi khởi động lần đầu nếu bạn chưa chạy file `.sql`. Tuy nhiên nên chạy file `.sql` trước để đảm bảo đầy đủ index/constraint đúng như thiết kế.

2. Tài khoản admin mặc định (đã có trong seed): 
   - Email: `admin@movie.com`
   - Mật khẩu: `Admin@123`

---

## 2. Cài đặt Backend

```bash
cd backend
npm install
cp .env.example .env
```

Mở file `.env` và cập nhật thông tin kết nối MySQL của bạn:

```
PORT=5000
DB_HOST=localhost
DB_PORT=3306
DB_NAME=movie_ticket
DB_USER=root
DB_PASSWORD=your_mysql_password
JWT_SECRET=change_this_to_a_long_random_secret
CLIENT_URL=http://localhost:5173
```

Chạy backend (dev mode với nodemon):

```bash
npm run dev
```

Hoặc chạy production:

```bash
npm start
```

Backend sẽ chạy tại `http://localhost:5000`. Kiểm tra health check: `GET http://localhost:5000/api/health`.

(Tùy chọn) Seed thêm dữ liệu mẫu (genres, cinema, phim, suất chiếu mẫu):

```bash
npm run seed
```

---

## 3. Cài đặt Frontend

```bash
cd frontend
npm install
cp .env.example .env
```

File `.env` mặc định trỏ tới backend local:

```
VITE_API_URL=http://localhost:5000/api
VITE_UPLOADS_URL=http://localhost:5000
```

Chạy frontend (dev mode):

```bash
npm run dev
```

Frontend chạy tại `http://localhost:5173` (Vite dev server có proxy sẵn `/api` và `/uploads` sang backend `:5000`).

Build production:

```bash
npm run build
npm run preview
```

---

## 4. Chạy toàn bộ dự án

Mở 2 terminal:

```bash
# Terminal 1
cd backend && npm run dev

# Terminal 2
cd frontend && npm run dev
```

Truy cập `http://localhost:5173`.

- Trang người dùng: Trang chủ, đăng ký/đăng nhập, danh sách phim, chi tiết phim (trailer YouTube, đánh giá, bình luận), đặt vé (chọn rạp/suất chiếu/ghế), thanh toán mô phỏng, lịch sử đặt vé, hủy vé, phim yêu thích, thông tin cá nhân.
- Trang quản trị: đăng nhập bằng tài khoản admin rồi vào `http://localhost:5173/admin` để quản lý phim, thể loại, diễn viên, đạo diễn, rạp, phòng, ghế, suất chiếu, vé, người dùng, khuyến mãi, banner, bình luận, đánh giá và xem dashboard doanh thu/biểu đồ.

---

## 5. API RESTful chính

| Method | Endpoint | Mô tả |
|---|---|---|
| POST | /api/auth/register | Đăng ký |
| POST | /api/auth/login | Đăng nhập |
| GET | /api/auth/profile | Lấy thông tin cá nhân |
| PUT | /api/auth/profile | Cập nhật thông tin cá nhân |
| PUT | /api/auth/change-password | Đổi mật khẩu |
| POST | /api/auth/forgot-password | Quên mật khẩu |
| POST | /api/auth/reset-password | Đặt lại mật khẩu |
| GET | /api/movies | Danh sách phim (tìm kiếm, lọc, sắp xếp, phân trang) |
| GET | /api/movies/:id | Chi tiết phim |
| POST/PUT/DELETE | /api/movies(/:id) | CRUD phim (Admin) |
| GET | /api/cinemas | Danh sách rạp |
| GET | /api/showtimes | Danh sách suất chiếu |
| GET | /api/showtimes/:id/seats | Sơ đồ ghế của suất chiếu |
| POST | /api/bookings | Đặt vé (thanh toán mô phỏng) |
| GET | /api/bookings/my | Lịch sử đặt vé của tôi |
| DELETE | /api/bookings/:id | Hủy vé (trước giờ chiếu) |
| POST | /api/reviews | Đánh giá phim |
| GET | /api/reviews/:movieId | Danh sách đánh giá theo phim |
| ...và đầy đủ CRUD cho genres, actors, directors, rooms, seats, promotions, banners, comments, favorites, users, dashboard (xem thư mục `backend/routes`) |

## 6. Bảo mật

- Mật khẩu mã hóa bằng `bcrypt`.
- Xác thực bằng `JWT` (Access Token), middleware `protect` + `admin` kiểm tra quyền theo role (`user` / `admin`).
- Chống SQL Injection: dùng Sequelize ORM (prepared statements tự động), không dùng raw query.
- `helmet` bảo vệ HTTP headers, `express-rate-limit` giới hạn số request (đặc biệt route auth).
- Validate dữ liệu đầu vào bằng `express-validator` (backend) và validate phía frontend trước khi submit form.
