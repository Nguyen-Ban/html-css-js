const STORAGE_KEY = 'MISA_CANDIDATES';
const SIDEBAR_KEY = 'MISA_SIDEBAR_STATE';
const SIDEBAR_ACTIVE_KEY = 'MISA_SIDEBAR_ACTIVE_INDEX';

const StorageUtils = {
    // Khởi tạo dữ liệu
    initData() {
        const data = localStorage.getItem(STORAGE_KEY);
        if (!data) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultCandidates));
        }
    },

    // Lấy danh sách
    getCandidates() {
        const data = localStorage.getItem(STORAGE_KEY);
        return data ? JSON.parse(data) : [];
    },

    // Lưu danh sách
    saveCandidates(candidates) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(candidates));
    },

    // Lấy trạng thái Sidebar
    getSidebarState() {
        return localStorage.getItem(SIDEBAR_KEY) === 'true'; // true = collapsed
    },

    // Lưu trạng thái Sidebar
    saveSidebarState(isCollapsed) {
        localStorage.setItem(SIDEBAR_KEY, isCollapsed);
    },

    // Lấy index mục sidebar đang active
    getActiveSidebarIndex() {
        const raw = localStorage.getItem(SIDEBAR_ACTIVE_KEY);
        const idx = Number.parseInt(raw ?? '-1', 10);
        return Number.isNaN(idx) ? -1 : idx; // -1 = chưa chọn
    },

    // Lưu index mục sidebar đang active
    saveActiveSidebarIndex(index) {
        localStorage.setItem(SIDEBAR_ACTIVE_KEY, String(index));
    }
};