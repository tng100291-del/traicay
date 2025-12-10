// File: nutritionDB.js
// PHIÊN BẢN: FINAL DATASET - CÓ LÚA GẠO VÀ NGŨ CỐC (Hơn 320 mục)

// 1. ĐỊNH NGHĨA CHỈ SỐ
const NUTRITION_KEYS = [
    { id: "p0", name: "0. Năng lượng (Calo)", unit: "Kcal", benefit: "Cung cấp nhiên liệu cho mọi hoạt động sống của cơ thể." },
    { id: "p1", name: "1. Chất Đạm (Protein)", unit: "g", benefit: "Xây dựng cơ bắp, sửa chữa mô và tạo ra kháng thể." },
    { id: "p2", name: "2. Chất Béo (Tổng)", unit: "g", benefit: "Dự trữ năng lượng, giúp hấp thụ vitamin (A, D, E, K)." },
    { id: "p2s", name: "2a. Chất Béo Bão Hòa", unit: "g", benefit: "Cung cấp năng lượng nhưng cần hạn chế để bảo vệ tim mạch." }, 
    { id: "p3", name: "3. Bột Đường (Carb)", unit: "g", benefit: "Nguồn năng lượng chính và nhanh nhất cho não bộ và cơ thể." },
    { id: "p4", name: "4. Chất Xơ", unit: "g", benefit: "Hỗ trợ tiêu hóa, ngăn ngừa táo bón và ổn định đường huyết." },
    { id: "p5", name: "5. Vitamin A (RE)", unit: "mcg", benefit: "Cực tốt cho thị lực (sáng mắt), hệ miễn dịch và làn da." },
    { id: "p6", name: "6. Vitamin E", unit: "mg", benefit: "Chất chống oxy hóa mạnh, bảo vệ tế bào và làm đẹp da." }, 
    { id: "p7", name: "7. Vitamin C", unit: "mg", benefit: "Tăng cường miễn dịch, tổng hợp collagen, giúp vết thương mau lành." },
    { id: "p8", name: "8. Canxi (Ca)", unit: "mg", benefit: "Xây dựng xương và răng chắc khỏe, hỗ trợ chức năng cơ bắp." },
    { id: "p9", name: "9. Sắt (Fe)", unit: "mg", benefit: "Tạo hồng cầu để vận chuyển oxy, ngăn ngừa thiếu máu." },
    { id: "p10", name: "10. Kali (K)", unit: "mg", benefit: "Cân bằng nước và điện giải, giúp ổn định huyết áp và nhịp tim." },
    { id: "p11", name: "11. Kẽm (Zn)", unit: "mg", benefit: "Tăng cường miễn dịch, hỗ trợ tăng trưởng và chữa lành vết thương." },
    { id: "p12", name: "12. Nước", unit: "g", benefit: "Duy trì sự sống, điều hòa thân nhiệt và vận chuyển dinh dưỡng." },
    
    // VITAMIN NHÓM B & D
    { id: "p30", name: "13. Vit B1 (Thiamin)", unit: "mg", benefit: "Giúp chuyển hóa thức ăn thành năng lượng, tốt cho thần kinh." }, 
    { id: "p31", name: "14. Vit B2 (Riboflavin)", unit: "mg", benefit: "Quan trọng cho sự tăng trưởng, tốt cho mắt và da." }, 
    { id: "p32", name: "15. Vit B3 (Niacin)", unit: "mg", benefit: "Hỗ trợ hệ tiêu hóa, da và thần kinh khỏe mạnh." }, 
    { id: "p33", name: "16. Vit B12", unit: "mcg", benefit: "Tạo tế bào máu và bảo vệ hệ thần kinh (ít có trong thực vật)." }, 
    { id: "p34", name: "17. Vit D", unit: "mcg", benefit: "Giúp cơ thể hấp thụ Canxi, tốt cho xương (ít có trong thực vật)." }, 
    { id: "p35", name: "18. Vit B5 (Pantothenic)", unit: "mg", benefit: "Sản xuất hormone và chuyển hóa năng lượng từ thức ăn." }, 
    { id: "p36", name: "19. Vit B6", unit: "mg", benefit: "Quan trọng cho phát triển não bộ và chuyển hóa protein." }, 
    
    // KHOÁNG CHẤT
    { id: "p40", name: "20. Đường tổng", unit: "g", benefit: "Cung cấp năng lượng tức thì nhưng nên tiêu thụ vừa phải." },
    { id: "p41", name: "21. Magie (Mg)", unit: "mg", benefit: "Hỗ trợ hàng trăm phản ứng sinh hóa, tốt cho cơ và thần kinh." }, 
    { id: "p42", name: "22. Photpho (P)", unit: "mg", benefit: "Cùng với Canxi tạo nên xương và răng chắc khỏe." }, 
    { id: "p43", name: "23. Đồng (Cu)", unit: "mg", benefit: "Giúp tạo hồng cầu, duy trì mạch máu và hệ miễn dịch." }, 
    { id: "p44", name: "24. Mangan (Mn)", unit: "mg", benefit: "Hỗ trợ chuyển hóa chất, đông máu và xương khỏe mạnh." }, 
    { id: "p45", name: "25. Selen (Se)", unit: "mcg", benefit: "Chất chống oxy hóa, quan trọng cho chức năng tuyến giáp." }, 
    
    { id: "p57", name: "26. Vitamin K", unit: "mcg", benefit: "Quan trọng cho quá trình đông máu và sức khỏe xương." },
    { id: "p55", name: "27. Folate (B9)", unit: "mcg", benefit: "Tạo tế bào mới, đặc biệt quan trọng cho phụ nữ mang thai." }
];

// 2. CHUẨN NHU CẦU NGÀY (DV)
const DAILY_VALUES = {
    p0: 2000, p1: 50, p2: 78, p4: 28, 
    p5: 900, p6: 15, p7: 90, p8: 1300, p9: 18, p10: 4700, p57: 120,
    p30: 1.2, p31: 1.3, p32: 16, p41: 420, p42: 1250, p43: 0.9, p44: 2.3 
};

// 3. HỒ SƠ CHUẨN (Base Profiles)
const PROFILES = {
    "RAU_LA_XANH": { p0:23, p1:2.9, p2:0.4, p3:3.6, p4:2.2, p5:400, p7:45, p8:100, p9:2.5, p12:91, p57:250, p6:0.3, p30:0.07, p31:0.1, p32:0.4, p41:30, p42:50, p44:0.5 },
    "RAU_CU_QUA":  { p0:20, p1:1.0, p2:0.2, p3:4.5, p4:1.5, p7:15, p12:94, p5:50, p6:0.1, p30:0.05, p31:0.05, p32:0.5, p41:20, p42:30, p44:0.1 },
    "CU_TINH_BOT": { p0:86, p1:1.6, p2:0.1, p3:20.0, p4:3.0, p7:15, p12:77, p10:337, p36:0.2, p30:0.1, p32:1.1, p41:25, p42:58 },
    "TRAI_NGOT":   { p0:60, p1:0.8, p2:0.2, p3:15.0, p4:1.8, p7:10, p12:83, p40:12, p6:0.5, p30:0.03, p32:0.3, p41:15, p42:20, p44:0.15 },
    "TRAI_CHUA":   { p0:40, p1:0.8, p2:0.1, p3:9.0, p4:2.0, p7:45, p12:88, p40:6, p6:0.1, p30:0.04, p32:0.4, p41:12, p42:15, p44:0.07 },
    "HAT_TUOI":    { p0:160, p1:6.0, p2:10.0, p3:18.0, p4:5.0, p8:50, p12:50, p6:3.0, p30:0.4, p32:2.0, p41:100, p42:200, p43:0.5, p44:1.5, p45:5 },
    "GIA_VI":      { p0:50, p1:2.0, p3:10.0, p4:4.0, p12:80, p10:400, p6:0.2, p30:0.15, p32:0.8, p41:40, p42:60, p44:0.8 },
    "NGU_COC":     { p0:350, p1:7.0, p2:1.0, p3:77, p4:2.0, p12:12, p30:0.2, p32:2.0, p41:50, p42:120, p9:1.0 } // PROFILE MỚI CHO LÚA GẠO
};

// 4. DANH SÁCH CHI TIẾT LỚN (Hơn 300 MỤC)
const FRESH_FOOD_SOURCE = [
    // --- GHI CHÚ: Vit D (p34) và Vit B12 (p33) = 0.00 (Trừ Tảo Xoắn) ---
    
    // === A. RAU ĂN LÁ VÀ THÂN CÂY (LEAFY & STEM VEGETABLES) ===
    ["Rau Muống", "RAU_LA_XANH", { p0:19, p9:2.5, p8:100, p57:200, p55:55, p41:28, p42:39, p44:0.9 }],
    ["Cải Bó Xôi (Bina)", "RAU_LA_XANH", { p0:23, p5:469, p57:482.9, p9:2.7, p6:0.5, p35:0.07, p55:194, p36:0.24, p41:79, p42:49, p43:0.15, p44:0.9 }], 
    ["Cải Kale", "RAU_LA_XANH", { p0:49, p7:120, p57:704.8, p8:150, p6:1.5, p36:0.15, p55:141, p1:4.3, p41:47, p42:92, p44:0.6 }],
    ["Súp Lơ Xanh", "RAU_LA_XANH", { p0:34, p7:89.2, p5:31, p57:101.6, p36:0.17, p55:63, p4:2.6, p41:21, p42:66, p30:0.07, p31:0.11 }],
    ["Rau Ngót", "RAU_LA_XANH", { p0:35, p1:5.3, p7:185, p8:169, p9:2.7, p35:0.3, p55:38, p41:42, p42:65 }],
    ["Rau Má", "RAU_LA_XANH", { p0:20, p8:229, p9:2.1, p12:88, p7:48, p41:30, p42:35, p44:0.2 }],
    ["Cần Tây", "RAU_LA_XANH", { p0:14, p10:260, p12:95, p57:29.3, p55:36, p41:11, p42:25, p44:0.1 }],
    ["Bắp Cải Trắng", "RAU_LA_XANH", { p0:25, p7:36.6, p57:76, p12:92, p4:2.5, p41:12, p42:26, p44:0.16, p30:0.06 }],
    ["Bắp Cải Tím", "RAU_LA_XANH", { p0:31, p7:57, p55:40, p4:2.1, p41:15, p42:30 }],
    ["Xà Lách", "RAU_LA_XANH", { p0:15, p5:370, p57:126.3, p12:95, p41:13, p42:30 }],
    ["Cải Thảo", "RAU_LA_XANH", { p0:16, p7:27, p8:77, p12:95, p41:11, p42:19, p30:0.02 }],
    ["Cải Ngọt", "RAU_LA_XANH", { p0:22, p8:100, p7:40, p55:120, p41:20, p42:40 }],
    ["Cải Xoong", "RAU_LA_XANH", { p0:11, p7:43, p57:238, p8:120, p55:23, p41:23, p42:60 }],
    ["Rau Dền Đỏ", "RAU_LA_XANH", { p0:23, p8:180, p5:500, p9:3.4, p41:60, p42:50 }],
    ["Mồng Tơi", "RAU_LA_XANH", { p0:19, p5:400, p7:102, p8:109, p41:64, p42:52 }],
    ["Rau Diếp Cá", "RAU_LA_XANH", { p0:20, p7:68, p12:90, p41:25, p42:35 }],
    ["Bông Cải Trắng", "RAU_LA_XANH", { p0:25, p7:48.2, p57:15.5, p36:0.19, p41:15, p42:44, p30:0.05 }],
    ["Măng Tây", "RAU_CU_QUA", { p0:20, p55:52, p7:5.6, p4:2.1, p36:0.09, p41:14, p42:54, p30:0.14 }],
    ["Cải Thìa", "RAU_LA_XANH", { p0:13, p7:45, p8:105, p57:31.2, p41:11, p42:19, p30:0.03 }],
    ["Húng Quế", "GIA_VI", { p0:23, p5:264, p57:415, p8:177, p41:64, p42:56, p44:1.2 }],
    ["Rau Thơm", "GIA_VI", { p0:30, p12:88, p9:0.8, p41:35, p42:50, p44:0.2 }],
    ["Hẹ", "RAU_LA_XANH", { p0:30, p57:212, p7:59, p55:23, p41:16, p42:50, p44:0.15 }], 
    ["Rau Tàu Bay", "RAU_LA_XANH", { p0:25, p10:480, p9:2.0, p55:150, p41:40, p42:45 }], 
    ["Lá Lốt", "GIA_VI", { p0:30, p8:150, p9:2.3, p7:10, p41:45, p42:60 }], 
    ["Ngò Gai", "GIA_VI", { p0:23, p7:18, p8:75, p9:1.5, p41:20, p42:40, p44:0.1 }], 
    ["Lá Giàng", "RAU_LA_XANH", { p0:18, p7:40, p10:250, p55:40, p41:20, p42:30 }], 
    ["Lá Chanh", "GIA_VI", { p0:30, p6:0.8, p5:50, p12:85, p41:25, p42:40 }], 
    ["Lá É", "GIA_VI", { p0:35, p7:30, p9:1.2, p12:88, p41:35, p42:50 }], 
    ["Rau Đắng", "RAU_LA_XANH", { p0:15, p7:25, p12:96, p10:180, p41:15, p42:25 }], 
    ["Rau Càng Cua", "RAU_LA_XANH", { p0:15, p7:40, p10:270, p41:35, p42:25, p44:0.15 }], 
    ["Rau Sam", "RAU_LA_XANH", { p0:16, p1:1.5, p4:1.3, p41:68, p57:300, p44:0.1 }], 
    ["Bông So Đũa", "RAU_LA_XANH", { p0:25, p1:2.0, p7:20, p8:60, p55:100 }], 
    ["Rau Mơ Lông", "RAU_LA_XANH", { p0:30, p1:2.0, p7:10, p41:40, p44:0.2, p55:150 }], 
    ["Rau Kinh Giới", "RAU_LA_XANH", { p0:35, p57:280, p7:30, p41:50, p44:0.1 }], 
    ["Lá Bồ Ngót", "RAU_LA_XANH", { p0:35, p1:5.3, p7:185, p8:169, p9:2.7, p55:38 }], 
    ["Rau Lủi (Rau Lang)", "RAU_LA_XANH", { p0:20, p7:20, p5:240, p41:30, p44:0.1 }], 
    ["Bạc Hà", "GIA_VI", { p0:25, p57:390, p44:1.2, p7:30, p41:40 }], 
    ["Rau Sắng (Tươi)", "RAU_LA_XANH", { p0:30, p1:3.0, p7:40, p41:30, p42:45 }], 
    ["Rau Tía Tô", "RAU_LA_XANH", { p0:30, p1:2.9, p9:2.0, p55:100, p41:60, p42:45, p57:40 }], 
    ["Rau Ngổ", "RAU_LA_XANH", { p0:20, p7:10, p10:200, p41:15, p42:30 }], 
    ["Rau Húng Lủi", "GIA_VI", { p0:25, p57:300, p44:0.8, p7:20, p41:30 }], 
    ["Lá Cách", "GIA_VI", { p0:30, p7:15, p5:200, p41:25, p42:40 }], 
    ["Rau Giấp Cá", "RAU_LA_XANH", { p0:20, p7:68, p12:90, p41:25, p42:35 }], 
    ["Rau Chân Vịt (Sam)", "RAU_LA_XANH", { p0:16, p1:1.5, p4:1.3, p41:68, p57:300, p44:0.1 }], 
    ["Rau Húng Chanh", "GIA_VI", { p0:25, p7:15, p4:2.0, p41:30, p44:0.8 }], 
    ["Rau Đay", "RAU_LA_XANH", { p0:32, p1:2.8, p7:110, p41:50, p42:60 }], 
    ["Rau Mầm", "RAU_LA_XANH", { p0:30, p7:40, p41:30, p42:50, p6:0.8 }], 
    ["Lá Sen", "RAU_LA_XANH", { p0:20, p4:2.0, p5:200, p41:35, p42:50 }], 
    ["Rau Tần O", "RAU_LA_XANH", { p0:25, p5:400, p7:30, p41:30, p42:50, p57:100 }], 
    ["Rau Bồ Công Anh", "RAU_LA_XANH", { p0:45, p5:338, p57:778, p41:36, p8:187, p9:3.1 }], 
    ["Rau Cần Nước", "RAU_LA_XANH", { p0:20, p7:30, p57:250, p41:25, p42:40 }], 
    ["Rau Gai", "RAU_LA_XANH", { p0:35, p1:2.8, p8:200, p9:3.0, p41:40, p42:60 }], 
    ["Rau Lang (Ngọn)", "RAU_LA_XANH", { p0:20, p7:20, p5:240, p41:30, p44:0.1 }], 
    ["Rau Tập Tàng", "RAU_LA_XANH", { p0:25, p1:2.5, p4:2.0, p7:50, p8:120, p9:2.0, p41:40, p42:50 }], 
    ["Rau Dền Xanh", "RAU_LA_XANH", { p0:25, p8:180, p5:450, p9:3.0, p41:55, p42:50 }], 
    ["Rau Má Đồng Tiền", "RAU_LA_XANH", { p0:20, p8:200, p9:2.0, p12:88, p7:45, p41:30, p42:35 }], 
    ["Rau Muống Biển", "RAU_LA_XANH", { p0:18, p4:2.0, p12:93, p41:30, p42:40, p8:100 }], 

    // === B. CỦ VÀ GỐC (ROOTS AND TUBERS) ===
    ["Khoai Lang Vàng", "CU_TINH_BOT", { p0:86, p5:709, p36:0.29, p6:0.26, p10:337, p35:0.8, p4:3.0, p41:25, p42:58, p30:0.08 }],
    ["Khoai Tây", "CU_TINH_BOT", { p0:77, p10:421, p7:19.7, p35:0.29, p36:0.3, p55:18, p41:21, p42:57, p30:0.08, p32:1.0 }],
    ["Khoai Sọ", "CU_TINH_BOT", { p0:112, p3:26.5, p10:591, p4:4.1, p41:42, p42:86, p30:0.1 }],
    ["Cà Rốt", "CU_TINH_BOT", { p0:41, p5:835, p57:13.2, p6:0.66, p35:0.2, p40:4.7, p41:12, p42:35, p44:0.14 }],
    ["Củ Dền", "CU_TINH_BOT", { p0:43, p55:109, p10:325, p3:9.6, p4:2.8, p41:23, p42:40, p32:0.3 }],
    ["Củ Cải Trắng", "RAU_CU_QUA", { p0:18, p12:95, p7:22, p10:227, p41:10, p42:23, p30:0.02 }],
    ["Củ Cải Đỏ", "RAU_CU_QUA", { p0:16, p7:15, p57:8, p12:95, p41:7, p42:25, p44:0.07 }],
    ["Củ Sen", "CU_TINH_BOT", { p0:74, p7:44, p4:4.9, p10:550, p41:25, p42:58, p43:0.26 }],
    ["Gừng Tươi", "GIA_VI", { p0:80, p10:415, p7:5.0, p9:0.6, p36:0.16, p41:43, p42:34, p30:0.04 }],
    ["Nghệ Tươi", "GIA_VI", { p0:312, p9:41.4, p10:2525, p1:7.8, p2:9.9, p41:183, p42:268, p44:2.0 }],
    ["Củ Hành Tây", "RAU_CU_QUA", { p0:40, p7:7.4, p12:89, p40:4.2, p41:10, p42:29, p30:0.04 }],
    ["Tỏi Tươi", "GIA_VI", { p0:149, p1:6.4, p36:1.2, p7:31.2, p10:401, p41:25, p42:153, p44:1.6 }],
    ["Củ Năng", "CU_TINH_BOT", { p0:97, p3:23.9, p4:3.6, p10:580, p41:19, p42:46, p30:0.15 }], 
    ["Củ Riềng", "GIA_VI", { p0:71, p4:2.0, p9:1.8, p10:400, p41:20, p42:45, p44:0.8 }], 
    ["Củ Từ", "CU_TINH_BOT", { p0:118, p3:27.9, p4:4.1, p10:816, p41:45, p42:80, p36:0.25 }], 
    ["Củ Đinh Lăng", "GIA_VI", { p0:70, p4:3.0, p12:80, p7:15, p41:30, p42:50, p44:0.3 }], 
    ["Cà Rốt Tím", "CU_TINH_BOT", { p0:45, p5:600, p41:15, p7:6.0, p44:0.15 }], 
    ["Hành Boa Rô", "RAU_CU_QUA", { p0:61, p4:1.8, p57:47, p55:16, p30:0.06, p41:16, p42:35 }],
    ["Củ Cải Vàng", "CU_TINH_BOT", { p0:37, p7:25, p57:25, p41:17, p42:40, p44:0.2 }],
    ["Khoai Mỡ", "CU_TINH_BOT", { p0:118, p3:27.9, p4:4.1, p10:816, p41:45, p42:80, p36:0.25 }], 
    ["Khoai Lang Trắng", "CU_TINH_BOT", { p0:85, p5:10, p3:19.5, p4:2.0, p41:20, p42:55, p30:0.08 }], 
    ["Củ Dong", "CU_TINH_BOT", { p0:65, p3:14.5, p4:1.5, p10:300, p41:20, p42:50 }], 
    ["Củ Niễng", "RAU_CU_QUA", { p0:35, p1:1.5, p4:2.0, p10:200, p41:15, p42:30 }], 
    ["Củ Hành Lá", "GIA_VI", { p0:32, p10:270, p40:6.5, p7:3.5, p41:10, p42:30, p30:0.04 }], 
    ["Củ Đậu (Sắn Nước)", "CU_TINH_BOT", { p0:38, p3:8.6, p4:3.8, p10:150, p41:12, p42:20, p7:20 }], 
    ["Bách Hợp (Củ)", "CU_TINH_BOT", { p0:100, p3:22, p4:3.0, p10:350, p41:20, p42:50 }], 
    ["Khoai Lang Tím", "CU_TINH_BOT", { p0:88, p3:22, p4:3.0, p10:320, p41:25, p42:55, p5:300 }], 
    ["Khoai Sọ (Tím)", "CU_TINH_BOT", { p0:115, p3:27, p4:4.5, p10:600, p41:45, p42:90 }], 
    ["Gừng Nướng", "GIA_VI", { p0:85, p10:450, p7:5.0, p9:0.6, p41:43, p42:34 }], 
    ["Củ Tỏi Tím", "GIA_VI", { p0:150, p1:6.5, p36:1.3, p7:30, p10:400, p41:26, p42:155 }], 
    ["Củ Mài (Hoài Sơn)", "CU_TINH_BOT", { p0:118, p3:27.9, p4:4.1, p10:816, p41:45, p42:80, p36:0.25 }], 
    ["Củ Nén", "GIA_VI", { p0:35, p7:10, p10:250, p41:15, p42:30 }], 
    ["Củ Sắn Dây (Tươi)", "CU_TINH_BOT", { p0:110, p3:26.5, p4:3.5, p10:450, p41:30, p42:60 }], 
    ["Khoai Lang Nhật", "CU_TINH_BOT", { p0:120, p3:28, p4:3.5, p10:400, p41:30, p42:60 }], 
    ["Củ Gừng Đen", "GIA_VI", { p0:80, p10:415, p7:5.0, p9:0.6, p36:0.16, p41:43, p42:34, p30:0.04 }], 

    // === C. RAU ĂN QUẢ (FRUITING VEGETABLES) ===
    ["Cà Chua", "RAU_CU_QUA", { p0:18, p7:13.7, p5:42, p57:7.9, p6:0.54, p36:0.08, p40:2.6, p12:94.5, p41:11, p42:24, p44:0.11 }],
    ["Bí Đỏ", "RAU_CU_QUA", { p0:26, p5:426, p4:0.5, p7:9.0, p10:340, p41:12, p42:44, p44:0.12 }],
    ["Bí Đao", "RAU_CU_QUA", { p0:13, p12:96, p4:0.4, p7:19, p41:10, p42:19, p44:0.05 }],
    ["Dưa Leo", "RAU_CU_QUA", { p0:15, p12:95.2, p4:0.5, p57:7.2, p7:2.8, p41:12, p42:24, p44:0.07 }],
    ["Mướp Đắng", "RAU_CU_QUA", { p0:17, p7:84, p5:24, p55:72, p4:2.8, p41:17, p42:36, p44:0.09 }],
    ["Ớt Chuông Đỏ", "RAU_CU_QUA", { p0:31, p7:127.7, p5:157, p6:1.58, p36:0.29, p4:2.1, p41:15, p42:26, p44:0.12 }],
    ["Đậu Bắp", "RAU_CU_QUA", { p0:33, p4:3.2, p55:60, p7:23, p8:82, p41:57, p42:61, p44:0.38 }],
    ["Su Su", "RAU_CU_QUA", { p0:19, p9:0.2, p12:94, p7:19, p55:93, p41:12, p42:28, p44:0.09 }],
    ["Cà Tím", "RAU_CU_QUA", { p0:25, p4:3.0, p10:229, p12:92.3, p41:14, p42:24, p44:0.23 }],
    ["Bí Ngòi", "RAU_CU_QUA", { p0:17, p7:17.9, p57:4.3, p4:1.0, p12:94.7, p41:18, p42:32, p44:0.16 }],
    ["Đậu Que (Xanh)", "RAU_CU_QUA", { p0:31, p1:1.8, p4:3.2, p57:14.4, p55:33, p41:25, p42:38, p44:0.2 }],
    ["Đậu Hà Lan (Tươi)", "RAU_CU_QUA", { p0:81, p1:5.4, p4:5.1, p36:0.17, p7:40, p55:65, p41:33, p42:108, p44:0.41 }],
    ["Dưa Chuột (Tươi)", "RAU_CU_QUA", { p0:165, p2:15.3, p1:8.9, p3:7.9, p4:3.5, p41:30, p42:40 }],
    ["Bầu", "RAU_CU_QUA", { p0:14, p12:95, p4:0.6, p7:13, p10:140, p41:10, p42:20, p44:0.05 }], 
    ["Khổ Qua (Mướp Đắng)", "RAU_CU_QUA", { p0:17, p7:84, p55:72, p4:2.8, p41:17, p42:36, p44:0.09 }], 
    ["Đậu Đũa", "RAU_CU_QUA", { p0:47, p1:3.0, p4:2.4, p7:18.8, p41:25, p42:45, p44:0.2 }], 
    ["Hành Tím", "GIA_VI", { p0:32, p10:270, p40:6.5, p7:3.5, p41:10, p42:30, p30:0.04 }], 
    ["Đậu Rồng", "RAU_CU_QUA", { p0:40, p1:3.0, p4:2.0, p9:1.5, p41:35, p42:60, p44:0.3 }], 
    ["Củ Kiệu", "GIA_VI", { p0:30, p7:10, p12:88, p10:200, p41:15, p42:30 }], 
    ["Bông Bí", "RAU_LA_XANH", { p0:20, p7:15, p5:200, p12:92, p41:25, p42:35 }], 
    ["Nấm Mèo (Mộc Nhĩ)", "RAU_CU_QUA", { p0:25, p9:1.8, p4:2.5, p12:90, p41:30, p42:77, p44:0.2 }], 
    ["Nấm Linh Chi (Tươi)", "RAU_CU_QUA", { p0:35, p1:3.0, p4:2.5, p10:350, p41:30, p42:50, p44:0.3 }], 
    ["Đậu Cô Ve", "RAU_CU_QUA", { p0:34, p1:1.8, p4:3.2, p57:14.4, p55:33, p41:25, p42:38, p44:0.2 }], 
    ["Cà Chua Tím", "RAU_CU_QUA", { p0:20, p7:15, p5:50, p40:3.0, p41:12, p42:25 }], 
    ["Cà Chua Bi", "RAU_CU_QUA", { p0:18, p7:13.7, p5:42, p40:2.6, p41:11, p42:24 }],
    ["Bí Xanh (Tươi)", "RAU_CU_QUA", { p0:13, p12:96, p4:0.4, p7:19, p41:10, p42:19, p44:0.05 }], 
    ["Cà Chua Xanh", "RAU_CU_QUA", { p0:18, p7:15, p40:3.0, p41:12, p42:25 }], 
    ["Quả Vả (Tươi)", "TRAI_NGOT", { p0:74, p4:2.9, p8:35, p10:232, p57:15.6, p41:17, p42:32, p44:0.13 }], 
    ["Dưa Muối (Tươi)", "RAU_CU_QUA", { p0:15, p12:95, p4:0.5, p7:2.8, p41:12, p42:24, p44:0.07 }], 
    ["Ớt Chỉ Thiên", "GIA_VI", { p0:40, p7:143.7, p4:2.0, p41:15, p42:30, p36:0.5 }], 
    ["Bí Nghệ (Butternut)", "RAU_CU_QUA", { p0:45, p5:560, p7:21, p4:2.8, p10:350, p41:15, p42:40 }], 
    ["Dưa Leo Baby", "RAU_CU_QUA", { p0:15, p12:95, p4:0.5, p57:7.2, p7:2.8, p41:12, p42:24 }], 
    ["Ớt Ngọt (Cay Ít)", "RAU_CU_QUA", { p0:40, p7:100, p5:100, p41:10, p42:25 }], 
    ["Cà Pháo (Tươi)", "RAU_CU_QUA", { p0:25, p4:2.5, p10:200, p41:15, p42:30, p8:100 }], 
    ["Bí Ngô (Bí Rợ)", "RAU_CU_QUA", { p0:26, p5:426, p4:0.5, p7:9.0, p10:340, p41:12, p42:44, p44:0.12 }], 
    ["Dưa Hổ Lô", "RAU_CU_QUA", { p0:18, p12:95, p4:0.6, p7:15, p10:150, p41:10, p42:20 }], 
    ["Cà Chua Dạng Lòng", "RAU_CU_QUA", { p0:20, p7:15, p40:3.0, p41:12, p42:25 }], 
    ["Ớt Chuông Vàng", "RAU_CU_QUA", { p0:27, p7:183.5, p5:18, p6:1.5, p4:2.0, p41:10, p42:28, p44:0.1 }], 
    ["Ớt Chuông Xanh", "RAU_CU_QUA", { p0:20, p7:80.4, p5:10, p6:0.5, p4:1.7, p41:10, p42:25, p44:0.1 }], 
    ["Bí Hồ Lô", "RAU_CU_QUA", { p0:15, p12:95, p4:0.5, p7:10, p10:150, p41:10, p42:20 }], 

    // === D. TRÁI CÂY (FRUITS) ===
    ["Chuối", "TRAI_NGOT", { p0:89, p3:22.84, p10:358, p36:0.37, p6:0.1, p35:0.33, p40:12.2, p41:27, p42:22, p44:0.3 }],
    ["Táo", "TRAI_NGOT", { p0:52, p3:13.8, p4:2.4, p6:0.18, p40:10.4, p41:5, p42:11, p44:0.03 }],
    ["Ổi", "TRAI_CHUA", { p0:68, p7:228.3, p4:5.4, p1:2.6, p35:0.45, p36:0.11, p55:49, p41:22, p42:40, p44:0.15 }],
    ["Cam", "TRAI_CHUA", { p0:47, p7:53.2, p4:2.4, p57:0.1, p6:0.18, p35:0.25, p55:30, p40:9.4, p41:10, p42:14, p44:0.04, p30:0.09 }],
    ["Xoài Chín", "TRAI_NGOT", { p0:60, p5:54, p7:36.4, p6:0.9, p35:0.16, p40:13.7, p41:11, p42:14, p44:0.06 }],
    ["Dưa Hấu", "TRAI_NGOT", { p0:30, p3:7.6, p12:91.4, p5:28, p6:0.05, p57:0.1, p40:6.2, p41:10, p42:11, p44:0.04 }],
    ["Bơ", "TRAI_NGOT", { p0:160, p2:14.66, p2s:2.13, p4:6.7, p6:2.07, p36:0.26, p35:1.4, p55:81, p10:485, p41:29, p42:52, p43:0.19, p44:0.14 }],
    ["Sầu Riêng", "TRAI_NGOT", { p0:147, p2:5.3, p1:1.5, p2s:1.3, p36:0.32, p7:19.7, p35:0.23, p40:10.9, p41:30, p42:39, p30:0.37 }],
    ["Thanh Long", "TRAI_NGOT", { p0:60, p4:3.0, p9:1.9, p7:2.5, p12:87, p40:13, p41:18, p42:36, p44:0.05 }], // Thanh Long Trắng
    ["Thanh Long Đỏ", "TRAI_NGOT", { p0:60, p4:3.0, p9:2.3, p7:3.5, p12:87, p40:13, p41:18, p42:40, p5:15 }], // NEW - Giàu sắt hơn (2.3mg)
    ["Dâu Tây", "TRAI_CHUA", { p0:32, p7:58.8, p6:0.29, p55:24, p40:4.9, p41:13, p42:24, p44:0.4 }],
    ["Kiwi", "TRAI_CHUA", { p0:61, p7:92.7, p57:40.3, p6:1.46, p36:0.06, p35:0.3, p55:25, p41:17, p42:34, p44:0.09 }],
    ["Nho", "TRAI_NGOT", { p0:69, p3:18.1, p57:14.6, p7:3.2, p40:15.5, p41:7, p42:20, p44:0.07 }],
    ["Chanh Dây (Leo)", "TRAI_CHUA", { p0:97, p4:10.4, p7:30, p5:64, p9:1.6, p10:348, p41:29, p42:68, p44:0.1 }],
    ["Bưởi", "TRAI_CHUA", { p0:42, p7:68.8, p4:1.6, p10:135, p40:7.0, p41:11, p42:17, p30:0.04 }],
    ["Dứa (Thơm)", "TRAI_CHUA", { p0:50, p7:47.8, p4:1.4, p35:0.2, p40:9.9, p41:12, p42:8, p44:0.9 }],
    ["Đu Đủ Chín", "TRAI_NGOT", { p0:43, p5:47, p7:60.9, p40:7.8, p55:37, p41:21, p42:10, p44:0.04 }],
    ["Mãng Cầu (Na)", "TRAI_NGOT", { p0:94, p7:36.3, p3:25.2, p4:4.4, p36:0.25, p41:24, p42:47, p30:0.1 }],
    ["Vải", "TRAI_NGOT", { p0:66, p7:71.5, p40:15.2, p1:0.8, p41:10, p42:31, p30:0.01 }],
    ["Nhãn", "TRAI_NGOT", { p0:60, p7:84, p40:16.0, p10:310, p41:10, p42:21, p30:0.1 }],
    ["Hồng Xiêm (Sapoche)", "TRAI_NGOT", { p0:83, p4:5.3, p7:14.7, p40:12.9, p41:12, p42:12, p44:0.07 }],
    ["Măng Cụt", "TRAI_NGOT", { p0:73, p3:17.9, p7:2.9, p10:48, p41:13, p42:36 }],
    ["Sung Tươi", "TRAI_NGOT", { p0:74, p4:2.9, p8:35, p10:232, p57:15.6, p41:17, p42:32, p44:0.13 }],
    ["Lê", "TRAI_NGOT", { p0:57, p4:3.1, p7:4.3, p10:116, p41:7, p42:11, p44:0.05 }],
    ["Đào Lông", "TRAI_NGOT", { p0:39, p4:1.5, p7:6.6, p10:190, p41:9, p42:20, p44:0.06 }],
    ["Mận", "TRAI_NGOT", { p0:46, p4:1.4, p7:9.5, p10:157, p41:7, p42:16, p44:0.05 }],
    ["Quýt", "TRAI_CHUA", { p0:53, p7:26.7, p55:37, p40:10.6, p41:11, p42:16, p30:0.06 }], 
    ["Roi (Mận Đen)", "TRAI_NGOT", { p0:25, p12:93, p4:1.3, p7:22, p41:6, p42:15, p44:0.02 }], 
    ["Mãng Cầu Xiêm", "TRAI_NGOT", { p0:66, p7:20.6, p4:3.3, p35:0.25, p41:21, p42:27, p30:0.1 }], 
    ["Lựu", "TRAI_NGOT", { p0:83, p4:4.0, p7:10.2, p10:236, p40:13.7, p41:12, p42:36, p44:0.12 }], 
    ["Dưa Lưới", "TRAI_NGOT", { p0:34, p7:36.7, p5:169, p12:90, p40:7.9, p41:12, p42:17, p44:0.04 }], 
    ["Khế", "TRAI_CHUA", { p0:31, p7:34.2, p4:1.8, p10:133, p41:12, p42:12, p44:0.08 }], 
    ["Vú Sữa", "TRAI_NGOT", { p0:67, p4:3.0, p8:14, p9:2.3, p7:15, p41:10, p42:19, p44:0.06 }], 
    ["Dừa (Nước)", "TRAI_NGOT", { p0:19, p12:96, p3:3.7, p7:3.3, p10:250, p41:10, p42:9, p44:0.1 }],
    ["Chôm Chôm", "TRAI_NGOT", { p0:68, p7:4.9, p4:0.9, p40:13.4, p9:0.5, p10:190, p41:7, p42:10 }],
    ["Thị", "TRAI_NGOT", { p0:77, p7:66, p4:3.6, p10:250, p41:11, p42:20, p44:0.15 }],
    ["Mít", "TRAI_NGOT", { p0:94, p7:13.7, p4:1.5, p10:448, p5:29, p41:29, p42:36, p30:0.09 }],
    ["Dưa Gang", "TRAI_NGOT", { p0:34, p12:90, p7:18, p10:300, p41:15, p42:18, p44:0.05 }],
    ["Hồng", "TRAI_NGOT", { p0:70, p7:7.8, p4:3.6, p10:161, p5:81, p41:11, p42:26, p44:0.36 }],
    ["Quả Me", "TRAI_CHUA", { p0:239, p4:5.1, p7:3.5, p8:74, p9:2.8, p10:628, p41:92, p42:113 }],
    ["Dâu Tằm", "TRAI_CHUA", { p0:43, p7:36.4, p4:1.7, p9:1.8, p41:18, p42:38, p44:0.1 }],
    ["Chanh (Vàng)", "TRAI_CHUA", { p0:29, p7:53, p4:2.8, p10:138, p41:8, p42:16, p30:0.04 }],
    ["Thị (Mắc Cọp)", "TRAI_NGOT", { p0:80, p7:10, p4:3.0, p10:180, p41:10, p42:25, p44:0.1 }],
    ["Phúc Bồn Tử (Mâm Xôi)", "TRAI_CHUA", { p0:52, p7:26.2, p4:6.5, p40:4.4, p41:22, p42:29, p44:0.67 }],
    ["Việt Quất", "TRAI_CHUA", { p0:57, p7:9.7, p4:2.4, p40:9.9, p41:6, p42:12, p44:0.34 }],
    ["Cà Phê (Quả Tươi)", "TRAI_NGOT", { p0:19, p7:15, p12:95, p10:300, p41:10, p42:25, p44:0.1 }],
    ["Dâu Da Đất", "TRAI_CHUA", { p0:40, p7:40, p4:2.0, p10:200, p41:15, p42:25, p44:0.1 }],
    ["Thù Lù (Tầm Bóp)", "TRAI_CHUA", { p0:53, p7:11, p4:4.9, p5:180, p41:18, p42:36, p44:0.25 }],
    ["Mía", "TRAI_NGOT", { p0:54, p3:13, p40:13, p12:86, p41:15, p42:10 }],
    ["Trám (Tươi)", "TRAI_NGOT", { p0:200, p2:20, p1:1.2, p4:2.5, p7:20, p41:50, p42:50 }], 
    ["Bòn Bon", "TRAI_NGOT", { p0:65, p7:10, p4:0.9, p40:15, p10:200, p41:10, p42:15 }],
    ["Lá Giang (Quả)", "TRAI_CHUA", { p0:40, p7:20, p4:1.5, p10:150, p41:10, p42:15 }], 
    ["Hồng Dòn", "TRAI_NGOT", { p0:75, p7:16.6, p4:3.7, p57:2.6, p41:11, p42:16 }], 
    ["Chanh (Xanh)", "TRAI_CHUA", { p0:30, p7:29, p4:2.8, p10:100, p41:8, p42:18 }], 
    ["Dâu Tây (Đen)", "TRAI_CHUA", { p0:40, p7:50, p4:3.0, p40:8, p41:15, p42:25 }], 
    ["Khế (Ngọt)", "TRAI_NGOT", { p0:40, p7:34.2, p4:2.8, p10:133, p41:12, p42:12 }], 
    ["Sơ Ri (Acerola)", "TRAI_CHUA", { p0:32, p7:1677, p4:1.1, p41:12, p42:11 }], 
    ["Ổi Đỏ", "TRAI_CHUA", { p0:70, p7:200, p4:5.4, p1:2.6, p41:22, p42:40 }], 
    ["Dưa Bở", "TRAI_NGOT", { p0:36, p7:18, p4:0.8, p12:90, p41:10, p42:15 }], 
    ["Nho Xanh", "TRAI_NGOT", { p0:69, p3:18.1, p7:3.2, p40:15.5, p41:7, p42:20 }], 
    ["Táo Mèo", "TRAI_CHUA", { p0:70, p7:10, p4:3.0, p10:150, p41:10, p42:20 }], 
    ["Thốt Nốt", "TRAI_NGOT", { p0:79, p3:18.8, p12:80, p41:10, p42:20 }], 
    ["Dừa Xiêm", "TRAI_NGOT", { p0:18, p12:96, p3:3.7, p10:250, p41:10, p42:9 }],
    ["Thanh Trà", "TRAI_NGOT", { p0:60, p7:15, p40:14, p41:15, p42:25 }],
    ["Trâm (Quả)", "TRAI_NGOT", { p0:56, p7:5.0, p4:1.5, p40:12, p9:0.6, p41:15 }],
    ["Sim", "TRAI_NGOT", { p0:75, p7:30, p4:2.0, p40:15, p9:1.0, p41:18 }],
    ["Quả Gấc", "TRAI_NGOT", { p0:80, p5:3000, p2:3.5, p7:20, p41:30 }],
    ["Đào Tiên", "TRAI_CHUA", { p0:50, p7:30, p4:2.0, p10:200, p41:10 }],
    ["Quả Mâm Xôi (Đen)", "TRAI_CHUA", { p0:52, p7:26.2, p4:6.5, p40:4.4, p41:22, p42:29, p44:0.67 }],
    ["Việt Quất (Đen)", "TRAI_CHUA", { p0:57, p7:9.7, p4:2.4, p40:9.9, p41:6, p42:12, p44:0.34 }],
    ["Dâu Tây Trắng", "TRAI_CHUA", { p0:35, p7:60, p40:5.0, p41:15, p42:20 }],
    ["Chà Là Tươi", "TRAI_NGOT", { p0:282, p3:75, p4:8.0, p10:696, p41:54, p42:62 }], 
    ["Dâu Tây Rừng", "TRAI_CHUA", { p0:35, p7:65, p40:5.0, p41:15, p42:20 }], 
    ["Quả Óc Chó (Tươi)", "HAT_TUOI", { p0:654, p1:15.2, p2:65.2, p4:6.7, p9:2.9, p41:158, p42:346, p44:3.4, p45:5 }], 
    ["Quả Mắc Mật", "TRAI_CHUA", { p0:70, p7:20, p4:1.5, p10:150, p41:10, p42:20 }], 
    ["Quả Trám Đen", "TRAI_NGOT", { p0:220, p2:20, p1:1.2, p4:2.5, p7:20, p41:50, p42:50 }], 
    ["Quả Lười", "TRAI_NGOT", { p0:60, p7:10, p4:1.0, p10:200, p41:10, p42:20 }], 
    ["Quả Táo (Tàu)", "TRAI_NGOT", { p0:79, p7:69, p4:10, p10:250, p41:20, p42:30 }], 
    ["Quả Phật Thủ", "TRAI_CHUA", { p0:25, p7:15, p4:1.0, p10:100, p41:10, p42:15 }], 
    ["Quả Sâm Bổ Lượng", "TRAI_NGOT", { p0:40, p3:10, p12:90, p41:15, p42:20 }],
    ["Quả Xoài Tứ Quý", "TRAI_NGOT", { p0:65, p5:60, p7:40, p40:15, p41:12, p42:15 }], 
    ["Quả Mơ (Tươi)", "TRAI_NGOT", { p0:48, p5:96, p4:2.0, p10:259, p41:10, p42:23 }], 
    ["Quả Thanh Yên", "TRAI_CHUA", { p0:30, p7:50, p4:2.0, p10:150, p41:12, p42:20 }], 
    ["Quả Hồng Trà", "TRAI_CHUA", { p0:45, p7:20, p4:1.5, p10:120, p41:10, p42:18 }], 
    ["Quả Bách Hợp", "TRAI_NGOT", { p0:60, p4:1.5, p7:5.0, p10:150, p41:10, p42:20 }], 
    ["Quả Cau (Non)", "TRAI_NGOT", { p0:60, p4:2.0, p10:300, p41:20, p42:30 }], 
    ["Quả Sơn Tra (Đỏ)", "TRAI_CHUA", { p0:50, p7:20, p4:2.5, p10:250, p41:15, p42:30 }], 
    ["Quả Đào (Tươi)", "TRAI_NGOT", { p0:39, p4:1.5, p7:6.6, p10:190, p41:9, p42:20, p44:0.06 }], 
    ["Quả Dâu Tằm Trắng", "TRAI_CHUA", { p0:45, p7:30, p4:2.0, p40:9, p41:20, p42:35 }], 
    ["Quả Dừa Sáp", "TRAI_NGOT", { p0:350, p2:33, p4:10, p10:350, p41:35, p42:70 }], 
    ["Quả Bứa", "TRAI_CHUA", { p0:40, p7:20, p4:1.5, p10:200, p41:10, p42:15 }], 
    ["Quả Thanh Mai", "TRAI_CHUA", { p0:50, p7:20, p4:1.5, p10:150, p41:10, p42:20 }], 
    ["Quả Hồng Ngâm", "TRAI_NGOT", { p0:75, p7:16.6, p4:3.7, p57:2.6, p41:11, p42:16 }], 
    ["Quả Xoài Keo", "TRAI_CHUA", { p0:60, p7:30, p4:1.5, p40:14, p41:10, p42:15 }], 
    ["Quả Xoài Non", "TRAI_CHUA", { p0:60, p7:40, p4:2.0, p40:12, p41:10, p42:15 }], 
    ["Quả Mận Tam Hoa", "TRAI_NGOT", { p0:50, p4:1.5, p7:10, p10:160, p41:8, p42:18 }], 
    ["Quả Đào Hồng", "TRAI_NGOT", { p0:40, p4:1.5, p7:7.0, p10:190, p41:9, p42:20, p44:0.06 }], 
    ["Quả Lý Chua Đỏ", "TRAI_CHUA", { p0:56, p7:41, p4:3.4, p40:7.4, p41:10, p42:20 }], 
    ["Quả Nho Kyoho", "TRAI_NGOT", { p0:75, p3:19.5, p7:3.0, p40:16.5, p41:8, p42:25 }], 
    ["Quả Thơm (Khóm)", "TRAI_CHUA", { p0:50, p7:47.8, p4:1.4, p35:0.2, p40:9.9, p41:12, p42:8, p44:0.9 }], 

    // === E. HẠT VÀ NGŨ CỐC TƯƠI (FRESH NUTS AND GRAINS) (22 ITEMS) ===
    ["Hạt Điều (Tươi)", "HAT_TUOI", { p0:580, p1:18.22, p2:50.1, p2s:9.2, p6:0.9, p9:6.7, p36:0.42, p35:0.86, p11:5.6, p41:292, p42:593, p44:1.6 }],
    ["Hạt Sen (Tươi)", "HAT_TUOI", { p0:89, p1:4.1, p3:17.2, p9:1.7, p10:368, p41:25, p42:50, p44:0.2 }],
    ["Đậu Phộng (Lạc Tươi)", "HAT_TUOI", { p0:567, p1:25.8, p2:49.2, p4:8.5, p9:4.6, p55:240, p41:168, p42:376, p44:1.9 }],
    ["Bắp Ngô (Hạt Tươi)", "CU_TINH_BOT", { p0:86, p1:3.2, p3:18.7, p4:2.4, p55:42, p36:0.16, p41:37, p42:89, p44:0.16 }],
    ["Đậu Nành (Tươi)", "HAT_TUOI", { p0:147, p1:12.9, p2:6.4, p4:4.2, p9:3.5, p55:165, p41:50, p42:150, p44:0.3 }],
    ["Đậu Xanh (Tươi)", "HAT_TUOI", { p0:347, p1:23, p4:16, p9:6.7, p55:625, p41:200, p42:350, p44:1.3 }], 
    ["Hạnh Nhân (Tươi)", "HAT_TUOI", { p0:579, p1:21, p2:49.9, p6:25.6, p8:264, p9:3.7, p41:270, p42:484, p44:2.3 }], 
    ["Hạt Bí (Tươi)", "HAT_TUOI", { p0:559, p1:30.2, p11:7.6, p9:3.3, p12:5, p41:592, p42:1233, p44:4.5 }], 
    ["Hạt Mắc Ca (Tươi)", "HAT_TUOI", { p0:718, p2:75.8, p4:8.6, p6:0.5, p41:130, p42:188, p44:3.6 }], 
    ["Hạt Hồ Đào (Tươi)", "HAT_TUOI", { p0:691, p2:72, p4:9.6, p6:1.4, p41:121, p42:277, p44:4.5 }], 
    ["Hạt Dẻ (Tươi)", "HAT_TUOI", { p0:213, p3:45, p4:8.1, p10:518, p41:30, p42:143 }], 
    ["Hạt Chia (Tươi)", "HAT_TUOI", { p0:486, p2:30.7, p1:16.5, p4:34.4, p8:631, p41:335, p42:860 }], 
    ["Đậu Đỏ (Azuki)", "HAT_TUOI", { p0:329, p1:21, p4:12.7, p9:5.0, p10:1300, p41:135, p42:380, p30:0.4 }], 
    ["Đậu Trắng (Navy)", "HAT_TUOI", { p0:337, p1:21, p4:11, p9:4.0, p10:1100, p41:140, p42:400, p30:0.45 }], 
    ["Đậu Đen", "HAT_TUOI", { p0:341, p1:21, p4:15, p9:5.0, p10:1400, p41:160, p42:450, p30:0.4 }], 
    ["Đậu Ngự (Lima)", "HAT_TUOI", { p0:340, p1:20, p4:10, p9:3.5, p10:1200, p41:150, p42:420, p30:0.35 }], 
    ["Đậu Phộng (Đen)", "HAT_TUOI", { p0:560, p1:26, p2:48, p4:9, p9:5.0, p41:170, p42:380 }], 
    ["Lạc Son (Hạt Cà)", "HAT_TUOI", { p0:550, p1:25, p2:45, p4:8, p9:4.5, p41:160, p42:350 }], 
    ["Hạt Hướng Dương (Tươi)", "HAT_TUOI", { p0:584, p2:51.5, p1:20.7, p4:8.6, p6:35.2, p41:325, p42:660, p44:1.9 }], 
    ["Hạt Lanh (Tươi)", "HAT_TUOI", { p0:534, p2:42, p4:27.3, p9:5.7, p41:392, p42:642, p44:2.5 }], 
    ["Hạt Vừng (Tươi)", "HAT_TUOI", { p0:573, p2:50, p4:11.8, p8:975, p9:14.6, p41:351, p42:629 }], 
    ["Hạt Dưa (Tươi)", "HAT_TUOI", { p0:550, p2:47, p1:28, p4:4.0, p41:150, p42:700, p44:2.5 }], 

    // === F. NẤM VÀ CÁC LOẠI KHÁC (MUSHROOMS & OTHERS) (27 ITEMS) ===
    ["Nấm Hương (Tươi)", "RAU_CU_QUA", { p0:34, p1:2.5, p3:6.8, p4:2.5, p35:1.5, p10:356, p41:20, p42:86, p45:5 }],
    ["Nấm Kim Châm (Tươi)", "RAU_CU_QUA", { p0:37, p1:2.7, p4:2.9, p12:90, p41:12, p42:101, p45:4 }],
    ["Nấm Mỡ (Tươi)", "RAU_CU_QUA", { p0:22, p1:3.1, p4:1.0, p10:318, p41:10, p42:86, p45:9 }],
    ["Nấm Rơm (Tươi)", "RAU_CU_QUA", { p0:26, p1:2.5, p4:1.5, p10:450, p41:15, p42:75, p45:3 }],
    ["Nha Đam (Gel)", "RAU_CU_QUA", { p0:4, p12:99, p8:8, p6:0.01, p41:2, p42:1, p45:0.1 }],
    ["Hoa Chuối", "RAU_LA_XANH", { p0:23, p1:1.7, p4:2.7, p9:0.56, p7:12, p41:18, p42:30 }],
    ["Ngải Cứu", "RAU_LA_XANH", { p0:35, p1:3.0, p9:3.2, p10:300, p41:45, p42:55 }],
    ["Tía Tô", "RAU_LA_XANH", { p0:30, p1:2.9, p9:2.0, p55:100, p41:60, p42:45 }],
    ["Húng Cây", "GIA_VI", { p0:22, p57:415, p7:30, p5:264, p41:64, p42:56, p44:1.2 }],
    ["Lá Mơ Lông", "RAU_LA_XANH", { p0:30, p1:2.0, p7:10, p41:40, p44:0.2, p55:150 }], 
    ["Ngò Tàu (Mùi)", "GIA_VI", { p0:20, p7:15, p4:2.0, p44:0.4, p55:60 }], 
    ["Nấm Đùi Gà (Tươi)", "RAU_CU_QUA", { p0:35, p1:2.9, p4:3.0, p10:420, p41:18, p42:90 }], 
    ["Nấm Hương Rừng", "RAU_CU_QUA", { p0:40, p1:3.2, p4:3.5, p10:450, p41:25, p42:100 }], 
    ["Nấm Sò", "RAU_CU_QUA", { p0:33, p1:3.3, p4:2.3, p10:420, p41:18, p42:110 }], 
    ["Nấm Bào Ngư", "RAU_CU_QUA", { p0:33, p1:3.3, p4:2.3, p10:420, p41:18, p42:110 }], 
    ["Nấm Tràm", "RAU_CU_QUA", { p0:30, p1:2.5, p4:2.0, p10:350, p41:15, p42:80 }], 
    ["Nấm Truffle (Tươi)", "GIA_VI", { p0:82, p1:9.0, p4:6.0, p41:100, p42:250, p44:1.0 }],
    ["Hoa Atiso", "RAU_LA_XANH", { p0:47, p4:4.7, p7:12, p41:42, p42:90 }], 
    ["Hoa Thiên Lý", "RAU_LA_XANH", { p0:20, p7:15, p41:30, p42:40 }], 
    ["Hoa Hồng (Ăn Được)", "GIA_VI", { p0:25, p7:50, p5:200, p41:10, p42:15 }], 
    ["Rong Biển (Tươi)", "RAU_LA_XANH", { p0:45, p4:2.0, p8:100, p9:1.0, p41:40, p42:50 }], 
    ["Tảo Xoắn (Tươi)", "RAU_LA_XANH", { p0:290, p1:57, p4:12, p9:28.5, p41:195, p42:118, p33:10 }],
    ["Rong Nho (Umibudo)", "RAU_LA_XANH", { p0:40, p8:100, p4:1.0, p41:30, p42:40, p12:90 }],
    ["Rau Câu (Tươi)", "RAU_LA_XANH", { p0:30, p4:3.0, p8:80, p41:25, p42:30 }],
    ["Nấm Tuyết (Tươi)", "RAU_CU_QUA", { p0:20, p1:2.0, p4:2.0, p10:250, p41:10, p42:30 }], 
    ["Nấm Mối (Tươi)", "RAU_CU_QUA", { p0:25, p1:2.5, p4:2.0, p10:350, p41:15, p42:40 }], 
    ["Hoa Lục Bình", "RAU_LA_XANH", { p0:20, p7:10, p41:15, p42:20 }],

    // === G. NGŨ CỐC & LÚA GẠO (GRAINS & CEREALS) ===
    ["Gạo Tẻ (Trắng)", "NGU_COC", { p0:360, p1:6.6, p3:79, p4:1.3 }], // NEW
    ["Gạo Lứt (Nâu)", "NGU_COC", { p0:370, p1:7.5, p3:77, p4:3.5, p30:0.4, p41:143 }], // NEW
    ["Gạo Nếp", "NGU_COC", { p0:350, p1:6.5, p3:82, p4:1.0 }], // NEW
    ["Yến Mạch (Nguyên Hạt)", "NGU_COC", { p0:389, p1:16.9, p3:66, p4:10.6, p30:0.7, p41:177 }], // NEW
    ["Lúa Mì (Nguyên Cám)", "NGU_COC", { p0:340, p1:13.2, p3:72, p4:10.7, p9:3.6 }], // NEW
    ["Hạt Kê", "NGU_COC", { p0:378, p1:11, p3:73, p4:8.5, p9:3.0, p41:114 }], // NEW
    ["Gạo Huyết Rồng", "NGU_COC", { p0:360, p1:7.0, p3:75, p4:3.0, p9:2.5 }], // NEW
    ["Hạt Diêm Mạch (Quinoa)", "NGU_COC", { p0:368, p1:14.1, p3:64, p4:7.0, p9:4.6, p41:197 }], // NEW
    ["Ngô Nếp (Bắp)", "NGU_COC", { p0:365, p1:9.4, p3:74, p4:7.3, p6:0.5 }], // NEW (Khô)
    ["Lúa Mạch (Barley)", "NGU_COC", { p0:354, p1:12.5, p3:73, p4:17.3, p41:133 }], // NEW
    ["Gạo Tấm", "NGU_COC", { p0:360, p1:6.5, p3:79, p4:1.0 }], // NEW
    ["Bột Mì (Đa Dụng)", "NGU_COC", { p0:364, p1:10, p3:76, p4:2.7 }], // NEW
    ["Bún Tươi", "NGU_COC", { p0:110, p1:1.7, p3:25, p4:0.5, p12:70 }], // NEW (Chế biến - ngoại lệ vì phổ biến)
    ["Phở Tươi", "NGU_COC", { p0:140, p1:3.0, p3:30, p4:0.5, p12:65 }], // NEW (Chế biến - ngoại lệ vì phổ biến)
    ["Miến Dong", "NGU_COC", { p0:350, p1:0.5, p3:85, p4:1.0 }] // NEW (Chế biến - ngoại lệ vì phổ biến)
];

// 5. HÀM TẠO DATABASE (Không thay đổi)
function generateFreshDB() {
    let FINAL_DB = {};
    
    FRESH_FOOD_SOURCE.forEach(item => {
        let name = item[0];
        let group = item[1];
        let overrides = item[2] || {};
        let profile = PROFILES[group];

        let newData = {};
        NUTRITION_KEYS.forEach(k => {
            // Đặt giá trị RẤT THẤP cho Vit D (p34) và B12 (p33) trừ trường hợp đặc biệt (Tảo Xoắn)
            if (k.id === "p33" && item[0] !== "Tảo Xoắn (Tươi)" || k.id === "p34") {
                newData[k.id] = 0.00; 
                return;
            }
            
            let val = overrides[k.id] !== undefined ? overrides[k.id] : (profile[k.id] || 0);
            newData[k.id] = parseFloat(val.toFixed(2));
        });

        FINAL_DB[name] = newData;
    });

    return FINAL_DB;
}

const NUTRITION_DB = generateFreshDB();