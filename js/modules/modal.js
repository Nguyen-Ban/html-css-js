(function (global) {
    function init({ state, dom, onChange }) {
        const {
            modal,
            btnAdd,
            btnClose,
            btnCancel,
            btnSave,
            modalTitle,
            inpId,
            inpName,
            inpMobile,
            inpEmail,
            inpAddress
        } = dom;

        if (!modal) return {};

        function toggleModal(isShow) {
            if (isShow) {
                modal.style.display = 'flex';
                setTimeout(() => modal.classList.add('open'), 10);
            } else {
                modal.classList.remove('open');
                setTimeout(() => modal.style.display = 'none', 300);
            }
        }

        function resetForm() {
            if (!inpId) return;
            inpId.value = '';
            inpName.value = '';
            inpMobile.value = '';
            inpEmail.value = '';
            inpAddress.value = '';
        }

        function openAddModal() {
            if (modalTitle) modalTitle.textContent = 'Thêm ứng viên';
            resetForm();
            toggleModal(true);
        }

        function openEditModal(id) {
            if (modalTitle) modalTitle.textContent = 'Chỉnh sửa thông tin ứng viên';
            const candidate = state.candidates.find(c => c.CandidateID == id);
            if (candidate) {
                inpId.value = candidate.CandidateID;
                inpName.value = candidate.CandidateName || '';
                inpMobile.value = candidate.Mobile || '';
                inpEmail.value = candidate.Email || '';
                inpAddress.value = candidate.Address || '';
                toggleModal(true);
            }
        }

        function saveCandidate() {
            if (!inpName.value.trim()) {
                Toast.error('Vui lòng nhập họ tên!');
                return;
            }
            if (!inpEmail.value.trim()) {
                Toast.error('Vui lòng nhập Email!');
                return;
            }

            const id = inpId.value;
            const formData = {
                CandidateName: inpName.value.trim(),
                Mobile: inpMobile.value.trim(),
                Email: inpEmail.value.trim(),
                Address: inpAddress.value.trim(),
                CandidateStatusName: 'Ứng tuyển'
            };

            if (id) {
                const index = state.candidates.findIndex(c => c.CandidateID == id);
                if (index !== -1) {
                    state.candidates[index] = { ...state.candidates[index], ...formData };
                    Toast.success('Cập nhật ứng viên thành công!');
                }
            } else {
                const newCandidate = {
                    ...formData,
                    CandidateID: new Date().getTime()
                };
                state.candidates.unshift(newCandidate);
                Toast.success('Thêm mới ứng viên thành công!');
            }

            StorageUtils.saveCandidates(state.candidates);
            if (typeof onChange === 'function') {
                onChange();
            }
            toggleModal(false);
        }

        // Events
        if (btnAdd) btnAdd.addEventListener('click', openAddModal);
        if (btnClose) btnClose.addEventListener('click', () => toggleModal(false));
        if (btnCancel) btnCancel.addEventListener('click', () => toggleModal(false));
        modal.addEventListener('click', (e) => {
            if (e.target === modal) toggleModal(false);
        });
        if (btnSave) btnSave.addEventListener('click', saveCandidate);

        return { openAddModal, openEditModal, toggleModal, resetForm, saveCandidate };
    }

    global.ModalModule = { init };
})(window);
