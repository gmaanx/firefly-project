# Firefly Algorithm — Cài đặt, Thực nghiệm & Trực quan hóa

![Python](https://img.shields.io/badge/Python-3.8%2B-3776AB?logo=python&logoColor=white)
![NumPy](https://img.shields.io/badge/NumPy-Core-013243?logo=numpy&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?logo=typescript&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-WebGL-000000?logo=threedotjs&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)

Dự án môn học Trí tuệ Nhân tạo (UEH) triển khai đầy đủ **Thuật toán Đom đóm (Firefly Algorithm — Xin-She Yang, 2008)** từ lõi toán học bằng Python, hệ thống kiểm chứng định lượng trên các hàm chuẩn đến giao diện web tương tác và ứng dụng nén ảnh màu RGB 24-bit.

---

## Tổng quan

Dự án được tổ chức thành hai nhánh đồng bộ qua hợp đồng dữ liệu **8 file JSON** (`data_exports/` → `web_ui/public/data/`):

- **Lõi thuật toán & Thực nghiệm (`core/`, `simulations/`):** Viết thuần bằng Python + NumPy (không phụ thuộc thư viện tối ưu ngoài), tái lập toàn bộ ví dụ tính tay Mục 13.5, bài toán có ràng buộc Mục 13.6 và 6 bài đo định lượng trên 4 hàm kiểm thử.
- **Web trực quan & Demo (`web_ui/`):** Ứng dụng đơn trang 4 tuyến đường (`/`, `/thuat-toan`, `/thuc-nghiem`, `/demo`) thay thế slide truyền thống — tích hợp đồ họa 3D, sandbox chạy thuật toán thật trên 7 hàm chuẩn và phòng thí nghiệm **lượng tử hóa bảng màu nén ảnh 24-bit** bằng Hybrid FA trên Web Worker.

### Kết quả thực nghiệm nổi bật

| Bài đo | Bài toán / Cấu hình | Kết quả ghi nhận |
| :--- | :--- | :--- |
| **01 · Hội tụ 3D** | Mặt cầu dịch tâm 3D (`n = 20, γ = 0.1, θ = 0.97, t = 500`) | Sai số đạt **`1.01 × 10⁻¹⁴`** (giảm hơn 13 bậc độ lớn) |
| **02 · Quy mô đàn & 10D** | Mặt cầu 3D & 10D (`n ∈ {5, 10, 20, 50}`, 5 seed) | **`n = 20`** tối ưu trên 10D (`1.58 × 10⁻¹²`, ~2.3s; nhanh gấp ~7.7× so với `n = 50`) |
| **03 · Độ phức tạp** | CountingProblem 5D (`n = 10 → 160`, 3 seed) | Độ dốc hồi quy log–log = **`2.031`** — khớp sát $\mathcal{O}(n^2)$ |
| **04 · Độ nhạy $\gamma$** | Mặt cầu 10D (15 tổ hợp $\gamma \times \theta$, `seed = 42`) | Dải tối ưu **$\gamma \in [0.01, 0.1]$** (~$10^{-12}$); $\gamma \ge 1.0$ triệt tiêu lực hút xa |
| **05 · Làm nguội $\alpha_t$ & Hybrid** | Mặt cầu 5D (`Fixed` vs `θ = 0.97` vs `Hybrid`, 5 seed) | `Fixed`: **0/5** · `Decaying`: **5/5 (100%)** đạt $10^{-3}$ · `Hybrid` tinh chỉnh sâu hơn |
| **06 · Đa cực trị** | Himmelblau 2D & Rastrigin 2D (`n = 40`, 3 seed) | Bắt trọn **`4 / 4`** cực tiểu toàn cục Himmelblau khi $\gamma = 1.0$ |
| **Ứng dụng · Nén ảnh RGB** | Lượng tử hóa màu 24-bit (`K = 16`, Hybrid FA, 32 vòng) | Giảm **`83.3%`** bit dữ liệu màu (`24 → 4 bpp`), ảnh mẫu đạt **`27.38 dB`** PSNR |

---

## Cấu trúc thư mục

```text
firefly-project/
├── core/
│   ├── problems.py        # Bài toán không ràng buộc (f) & hàm phạt tĩnh có ràng buộc (Π)
│   ├── parameters.py      # Khoảng cách Euclid r_ij, độ hấp dẫn β(r) và cập nhật α_t
│   ├── population.py      # Khởi tạo quần thể, kẹp biên [Lb, Ub] và xếp hạng đàn
│   └── engine.py          # Dịch chuyển cặp move_firefly_pair() & bộ giải FireflySolver
├── simulations/
│   ├── demos.py           # Ví dụ tính tay 3D (Mục 13.5) & tối ưu có ràng buộc (Mục 13.6)
│   └── experiments.py     # 6 bài thực nghiệm hội tụ, cỡ đàn, O(n²), γ/θ, Hybrid và đa cực trị
├── data_exports/          # 8 file JSON kết quả xuất từ main_export.py
├── tests/
│   └── test_tv10.py       # Unit test kiểm tra gom cụm, độ phức tạp, RNG và hợp đồng dữ liệu
├── web_ui/                # Ứng dụng Web trực quan (React, TypeScript, Three.js, GSAP, Vitest)
├── main_export.py         # Điểm chạy tổng hợp toàn bộ thực nghiệm và xuất JSON
└── requirements.txt       # Thư viện Python (numpy)
```

---

## Hướng dẫn cài đặt & chạy nhanh

### 1. Chạy nhánh Python (Thuật toán & Thực nghiệm)

Yêu cầu **Python 3.8+** và **NumPy**:

```bash
git clone https://github.com/gmaanx/firefly-project.git
cd firefly-project

python -m venv .venv
# Windows PowerShell: .\.venv\Scripts\Activate.ps1
# macOS / Linux:      source .venv/bin/activate

pip install -r requirements.txt
```

Các lệnh chạy chính:

```bash
# Kiểm định unit test (~0.1s)
python -m unittest tests/test_tv10.py -v

# Chạy toàn bộ thực nghiệm và xuất lại 8 file JSON vào data_exports/ (~1–2 phút)
python main_export.py
```

Ví dụ gọi nhanh bộ giải `FireflySolver` trực tiếp bằng Python:

```python
import numpy as np
from core.problems import UnconstrainedProblem
from core.parameters import FAParameters
from core.engine import FireflySolver

np.random.seed(42)
res = FireflySolver(
    problem=UnconstrainedProblem(d=3),
    params=FAParameters(alpha0=1.0, beta0=1.0, gamma=0.1, theta=0.97),
    n_fireflies=20,
).run(t_max=500)

print("nbest =", np.round(res["nbest"], 6))  # [1. 1. 1.]
print("fbest =", f"{res['fbest']:.3e}")      # 1.007e-14
```

### 2. Chạy giao diện Web trực quan (`web_ui/`)

Yêu cầu **Node.js 18+**:

```bash
cd web_ui
npm install

npm test          # Kiểm thử Vitest (đối chiếu độ khớp bộ giải TS <-> Python & schema JSON)
npm run build     # Kiểm tra kiểu TypeScript và build bản sản xuất
npm run preview   # Khởi chạy máy chủ trình chiếu tại http://localhost:4173
```

*(Hoặc dùng `npm run dev` khi phát triển. Nếu vừa chạy lại `python main_export.py`, chạy thêm `npm run prepare-data` để đồng bộ JSON vào `web_ui/public/data/`.)*

**Phím tắt hỗ trợ khi trình chiếu trên Web:**
- `1` – `4`: Chuyển nhanh Trang chủ (`/`) · Thuật toán (`/thuat-toan`) · Thực nghiệm (`/thuc-nghiem`) · Mô phỏng (`/demo`).
- `Space`: Chạy / tạm dừng mô phỏng tại Lab 1 (`/demo`).
- `←` / `→`: Lướt qua lại 6 bài đo (`/thuc-nghiem/...`) hoặc 11 thành viên (`/phan-cong/...`).
- `Esc`: Quay về trang tổng hoặc đóng menu · `M`: Mở / đóng menu điều hướng · `F11`: Toàn màn hình.

---

## Phân công thành viên

| STT | Thành viên | Mã | Giai đoạn | File / Module | Nhiệm vụ chính |
| :-: | :--- | :-: | :-: | :--- | :--- |
| 01 | **Huỳnh Triết** | `TV1` | GĐ 01 | `core/problems.py` | Phát biểu bài toán cực tiểu $D$ chiều, ý tưởng sinh học (Mục 13.1–13.3) và lớp `UnconstrainedProblem`. |
| 02 | **Bảo Ngân** | `TV2` | GĐ 01 | `core/parameters.py` | Quy luật giảm sáng $\beta(r)$, các tham số $\alpha, \beta_0, \gamma, \theta$ (Mục 13.2.1, 13.2.3) và lớp `FAParameters`. |
| 03 | **Quỳnh Trâm** | `TV3` | GĐ 02 | `core/population.py` | Sơ đồ khối 5 bước (Algorithm 12) cùng các hàm `init_population`, `find_limits`, `rank_fireflies`. |
| 04 | **Nhật Mai** | `TV4` | GĐ 03 | `core/engine.py` | Phân tích phương trình dịch chuyển (13.3), bước nhiễu ngẫu nhiên và cài đặt `move_firefly_pair`. |
| 05 | **Trâm Anh** | `TV5` | GĐ 03 | `core/engine.py` | Vòng lặp lồng nhau $\mathcal{O}(n^2)$, đối chiếu mã Matlab/C++ và ghép bộ giải `FireflySolver`. |
| 06 | **Tấn Thịnh** | `TV6` | GĐ 04 | `simulations/demos.py` | Giải tay chi tiết ví dụ 5 đom đóm 3D (Mục 13.5) và viết `run_worked_example_13_5`. |
| 07 | **An Khang** | `TV7` | GĐ 04 | `core/problems.py`, `simulations/demos.py` | Tối ưu có ràng buộc bằng hàm phạt tĩnh $\Pi(\mathbf{x})$ (Mục 13.6), `ConstrainedProblem` và `run_constrained_demo`. |
| 08 | **Thiên Đức** | `TV8` | GĐ 05 | `simulations/experiments.py` | Thực nghiệm tốc độ hội tụ ở $t \in \{100, 200, 500\}$ và khảo sát quy mô đàn $n$ trên 3D/10D (`exp_convergence_benchmark`). |
| 09 | **Nguyễn Ân** | `TV9` | GĐ 05 | `simulations/experiments.py` | Thực nghiệm độ nhạy 15 tổ hợp $(\gamma, \theta)$ trên không gian 10D (`exp_parameter_sensitivity`). |
| 10 | **Tiến Tài** | `TV10` | GĐ 05 | `simulations/experiments.py`, `main_export.py` | Tách đàn đa cực trị (Himmelblau, Rastrigin), đo độ phức tạp $\mathcal{O}(n^2)$, so sánh Hybrid FA và xuất 8 file JSON. |
| 11 | **Gia Mẫn** | `TV11` | GĐ 06 | `web_ui/` | Xây dựng giao diện web tương tác, sandbox mô phỏng 7 hàm chuẩn và ứng dụng nén ảnh RGB 24-bit bằng Hybrid FA. |

---

## Tài liệu tham khảo

- Xin-She Yang (2008), *Nature-Inspired Metaheuristic Algorithms*, Luniver Press — **Chương 13: Firefly Algorithm** (Mục 13.1 – 13.7, Algorithm 12, Listing 13.1 – 13.4).
- Xin-She Yang (2009), *Firefly Algorithms for Multimodal Optimization*, Stochastic Algorithms: Foundations and Applications (SAGA), LNCS 5792, pp. 169–178.
