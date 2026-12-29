export const weights = ['0 kg - 5 kg', '5 kg - 10 kg', '10 kg - 40 kg'];
export const seeds = ['Bạc Hà Mèo', 'Hương Thảo', 'Hoa Păng Xê'];
type Item = string | { t: string; sub: string[] };
export interface Product { slug: string; photo: string; color: string; accent: string; crumb: string; title: string; homeTitle: string; listTitle: string;
  homeBadge: string; listBadge: string; badge: string; price: string; summary: string; bullets: string[]; quote: string; rest: string; heading: string; details: Item[]; }
const b1 = 'Quy trình hỏa táng cá thể 1:1 minh bạch, chỉ một bé duy nhất trong lò và có mã nhận diện riêng biệt xuyên suốt.';
const b2 = 'Bàn giao trọn vẹn tro cốt của bé đi kèm bộ **Chậu ươm mầm & Hạt giống** để gia đình tự tay gieo trồng.';
const b3 = 'Hướng dẫn chăm sóc chi tiết giúp dưỡng chất từ tro cốt hòa quyện cùng đất, nuôi dưỡng một cái cây xanh tốt thay cho sự hiện diện của bé bên cạnh gia đình.';
export const products: Product[] = [
{ slug: 'co-ban', photo: 'basic', color: '#e0ffd6', accent: '#2fa84f', crumb: 'Gói cơ bản', title: 'Gói Cơ bản', homeTitle: 'Gói Cơ bản', listTitle: 'Gói Cơ bản',
  homeBadge: 'Chỉ có chậu', listBadge: 'Chỉ có chậu', badge: 'Chỉ có chậu', price: '1.000.000 VNĐ',
  summary: 'Hỏa táng riêng 1:1 với mã nhận diện cá nhân. Trao gửi tro cốt kèm bộ hạt giống và chậu trồng, để bé tiếp tục hiện diện dưới một mầm sống xanh tươi.',
  bullets: [b1, b2, b3],
  quote: '"Sự ra đi không phải là kết thúc, mà là khởi đầu cho một hình hài mới xanh tươi ngay trong ngôi nhà của bạn."',
  rest: 'Gói Cơ Bản mang đến quy trình hỏa táng cá thể 1:1 trang trọng, minh bạch, kết hợp cùng bộ kit trồng cây từ tro cốt để bé tiếp tục đồng hành bên gia đình dưới một mầm sống mới.',
  heading: 'Chi tiết dịch vụ & Hạng mục bàn giao:', details: [
  '**Hỏa táng riêng biệt 1:1:** Cam kết chỉ duy nhất một bé trong lò suốt quá trình thực hiện, tuyệt đối không hỏa táng chung.',
  '**Mã nhận diện cá nhân:** Mỗi bé được gắn mã định danh riêng biệt từ lúc tiếp nhận, đảm bảo tro cốt được hoàn trả chính xác 100% về đúng gia đình.',
  { t: '**Bộ Chậu Ươm Mầm (Bio-Urn Kit) bao gồm:**', sub: ['01 Chậu trồng cây thiết kế tối giản, thân thiện với môi trường.', '01 Gói hạt giống tùy chọn (gợi ý: Hoa hướng dương, Cỏ bốn lá, Sen đá, Oải hương hoặc Cây trường sinh).', '01 Túi giá thể đất dinh dưỡng đã được cân bằng độ pH chuyên dụng (giúp trung hòa độ kiềm tự nhiên trong tro cốt để rễ cây phát triển khỏe mạnh).', '01 Thẻ gỗ khắc tên bé để cắm trên chậu cây + Sổ tay hướng dẫn ươm mầm chi tiết.'] }] },
{ slug: 'trung-binh', photo: 'standard', color: '#fff8c2', accent: '#e0b000', crumb: 'Gói trung bình', title: 'Gói Trung Bình', homeTitle: 'Gói Trung bình', listTitle: 'Gói Trung cấp',
  homeBadge: 'Chậu + Kỷ vật', listBadge: 'Chậu + Kỷ vật', badge: 'Chậu + Kỷ vật', price: '2.000.000 VNĐ',
  summary: 'Hỏa táng riêng 1:1 trọn vẹn. Nhận lại chậu cây ươm mầm từ tro cốt của bé cùng bộ kỷ vật nhỏ xinh để lưu giữ những ký ức không bao giờ phai.',
  bullets: ['Toàn bộ quy trình hỏa táng cá thể 1:1 và mã nhận diện riêng biệt như Gói Cơ bản.', 'Bộ **Chậu ươm mầm & Hạt giống** để biến tro cốt của bé thành một mầm cây sống động trong không gian nhà bạn.', 'Đi kèm **bộ kỷ vật tưởng niệm** (dấu chân lưu niệm, lọ thủy tinh mini, vòng tay/mặt dây chuyền lưu tro hoặc khung ảnh — tùy chọn theo dịch vụ thực tế của tiệm) để gia đình luôn mang theo hình bóng của bé bên mình.'],
  quote: '"Một mầm xanh lớn lên trong góc nhà, và một kỷ vật nhỏ bé luôn nằm gọn trong lòng bàn tay."',
  rest: 'Bên cạnh việc biến tro cốt của bé thành một cái cây xanh mát, Gói Trung Cấp bổ sung thêm bộ kỷ vật chế tác riêng giúp gia đình lưu giữ những dấu ấn vật lý ấm áp nhất về người bạn nhỏ.',
  heading: 'Chi tiết dịch vụ & Hạng mục bàn giao', details: [
  '**Bao gồm toàn bộ quyền lợi của Gói Cơ Bản:** Hỏa táng riêng 1:1, mã nhận diện cá nhân và Bộ Chậu Ươm Mầm (chậu + hạt giống + đất cân bằng pH + thẻ gỗ khắc tên).',
  '**Nâng cấp Chậu Ươm Mầm:** Chậu gốm sứ tráng men cao cấp với kiểu dáng tinh tế, phù hợp trưng bày ở bàn làm việc, ban công hoặc phòng khách.',
  { t: '**Bộ Kỷ Vật Tưởng Niệm (Keepsake Set):**', sub: ['**Khung lưu dấu chân/mũi:** Bộ đất sét nặn không độc hại kèm khung gỗ để in lại dấu chân xinh xắn của bé trước khi hỏa táng.', '**Lọ thủy tinh lưu giữ kỷ niệm:** Dùng để cất giữ một nhúm lông nhỏ hoặc một phần tro cốt tinh khiết của bé.', '**Mặt dây chuyền / Móc khóa lưu tro:** Chế tác từ thép không gỉ/bạc, có khoang rỗng nhỏ bên trong để bạn luôn mang bé theo bên mình.'] }] },
{ slug: 'cao-cap', photo: 'premium', color: '#ffd6e2', accent: '#e8455f', crumb: 'Gói cao cấp', title: 'Gói Cao Cấp', homeTitle: 'Gói Cao cấp', listTitle: 'Gói Cao cấp',
  homeBadge: 'Tổ chức tang lễ + Chậu + Kỷ vật', listBadge: 'Tổ chức tang lễ + Gói Trung', badge: 'Chậu + Kỷ vật', price: '5.000.000 VNĐ',
  summary: 'Một lời chào tạm biệt trọn vẹn trong không gian ấm cúng. Hỏa táng riêng 1:1, trao tặng chậu cây ươm mầm từ tro cốt và bộ kỷ vật tưởng niệm.',
  bullets: [b1, b2, b3],
  quote: '"Dành cho những người bạn nhỏ xứng đáng có một lời chào tạm biệt thật dịu dàng và trọn vẹn nhất."',
  rest: 'Gói Cao Cấp chăm chút từ giây phút tiễn đưa cuối cùng trong không gian tang lễ riêng tư, cho đến khi bé hóa thân thành mầm xanh và những kỷ vật trường tồn cùng thời gian.',
  heading: 'Chi tiết dịch vụ & Hạng mục bàn giao', details: [
  { t: '**Tổ Chức Tang Lễ Riêng Tư (60 – 90 phút):**', sub: ['Phòng tiễn biệt riêng tư, yên tĩnh, được bài trí hoa tươi, nến thơm và nhạc nhẹ nhàng.', 'Vệ sinh, chải chuốt lại bộ lông cho bé sạch sẽ, tươm tất trước khi gia đình vào thăm viếng.', 'Nghi thức đọc lời tiễn biệt, thắp nến và dành không gian riêng để gia đình nói lời tạm biệt lần cuối trước khi đưa bé vào lò hỏa táng.', 'Hỗ trợ chụp ảnh lưu niệm khoảnh khắc tiễn biệt (nếu gia đình có nhu cầu).'] },
  '**Hỏa táng riêng 1:1 & Mã nhận diện cá nhân:** Gia đình có thể quan sát quá trình đưa bé vào lò (tùy chọn) để hoàn toàn an tâm.',
  '**Bộ Chậu Ươm Mầm Cao Cấp:** Chậu gốm nghệ thuật kích thước lớn (phù hợp với cây thân gỗ nhỏ hoặc cây lâu năm), bộ hạt giống cao cấp, đất cân bằng pH và bảng tên đồng/gỗ khắc laser tinh xảo.',
  { t: '**Bộ Kỷ Vật Tưởng Niệm Đầy Đủ:**', sub: ['Khung ảnh gỗ đôi kết hợp bản in dấu chân của bé.', 'Lọ thủy tinh nút bần lưu giữ lông của bé.', 'Trang sức lưu tro cao cấp (dây chuyền hoặc vòng tay khắc tên).', 'Giấy chứng nhận hỏa táng cá thể và thư cảm ơn gửi riêng cho gia đình.'] }] },
];
export const rich = (s: string) => s.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
