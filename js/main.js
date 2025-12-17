document.addEventListener('DOMContentLoaded', () => {
    StorageUtils.initData();

    const state = window.AppState;
    // Chuẩn hóa dữ liệu từ localStorage/candidate-data.js về đúng cột hiển thị trong HTML
    const rawCandidates = StorageUtils.getCandidates();
    const normalizeCandidate = (r) => ({
        // Giữ toàn bộ trường gốc để hiển thị nhiều cột theo HTML
        ...r,
        // Bổ sung vài trường hiển thị thuận tiện
        CandidateID: r.CandidateID,
        Source: r.ChannelName ?? '--',
        Campaign: r.RecruitmentCampaignNames ?? r.JobPositionName ?? r.RecruitmentName ?? '--',
        CandidateName: r.CandidateName ?? '--',
        Email: r.Email ?? '--',
        Mobile: r.Mobile ?? '--',
        // Trạng thái tổng hợp để hiển thị khi thiếu dữ liệu
        DisplayStatus: r.RecruitmentRoundName ?? r.CandidateStatusName ?? (r.IsNew ? 'Mới' : 'Ứng tuyển')
    });
    state.candidates = Array.isArray(rawCandidates) ? rawCandidates.map(normalizeCandidate) : [];
    state.currentPage = 1;
    state.pageSize = 25;
    state.filterKeyword = '';

    const dom = {
        tableBody: document.querySelector('#tbCandidate tbody'),
        totalRecordEl: document.getElementById('totalRecord'),
        pagingRangeEl: document.getElementById('pagingRange'),
        pageSizeSelect: document.getElementById('pageSizeSelect'),
        btnPrev: document.getElementById('btnPrevPage'),
        btnNext: document.getElementById('btnNextPage'),
        searchInput: document.getElementById('txtSearch'),
        sidebar: document.getElementById('sidebar'),
        btnToggleSidebar: document.getElementById('btnToggleSidebar'),
        sidebarItems: document.querySelectorAll('.sider-item'),
        modal: document.getElementById('modalCandidate'),
        btnAdd: document.getElementById('btnAddCandidate'),
        btnClose: document.getElementById('btnCloseModal'),
        btnCancel: document.getElementById('btnCancelModal'),
        btnSave: document.getElementById('btnSaveCandidate'),
        modalTitle: document.getElementById('modalTitle'),
        inpId: document.getElementById('candidateId'),
        inpName: document.getElementById('inpName'),
        inpMobile: document.getElementById('inpMobile'),
        inpEmail: document.getElementById('inpEmail'),
        inpAddress: document.getElementById('inpAddress')
    };

    const render = () => TableModule.renderTable(state, dom);

    SidebarModule.init({
        sidebar: dom.sidebar,
        sidebarItems: dom.sidebarItems,
        btnToggleSidebar: dom.btnToggleSidebar
    });

    const modalApi = ModalModule.init({
        state,
        dom,
        onChange: render
    });

    if (dom.btnPrev) {
        dom.btnPrev.addEventListener('click', () => {
            if (state.currentPage > 1) {
                state.currentPage -= 1;
                render();
            }
        });
    }

    if (dom.btnNext) {
        dom.btnNext.addEventListener('click', () => {
            const totalPages = Math.ceil(state.candidates.length / state.pageSize);
            if (state.currentPage < totalPages) {
                state.currentPage += 1;
                render();
            }
        });
    }

    if (dom.pageSizeSelect) {
        dom.pageSizeSelect.addEventListener('change', (e) => {
            const next = parseInt(e.target.value, 10);
            if (!Number.isNaN(next)) {
                state.pageSize = next;
                state.currentPage = 1;
                render();
            }
        });
    }

    let searchTimeout;
    if (dom.searchInput) {
        dom.searchInput.addEventListener('input', (e) => {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                state.filterKeyword = e.target.value;
                state.currentPage = 1;
                render();
            }, 300);
        });
    }

    // Ensure modal API is referenced to avoid unused vars lint
    if (modalApi && modalApi.openAddModal) {
        // no-op placeholder to keep reference
    }

    render();
});