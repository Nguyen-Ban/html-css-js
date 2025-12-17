const Toast = {
    show(type, message) {
        const toastBox = document.getElementById('toast-box');
        if (!toastBox) return;

        const toast = document.createElement('div');
        
        // Thêm class chung và class theo type (success/error)
        toast.classList.add('toast', `toast-${type}`);
        
        const iconSymbol = type === 'success' ? '&#10004;' : '&#10005;';
        
        toast.innerHTML = `
            <div class="toast-icon">${iconSymbol}</div>
            <div class="toast-msg">${message}</div>
        `;

        toastBox.appendChild(toast);

        // Tự động xóa khỏi DOM sau khi chạy hết animation (3s hiện + 0.5s ẩn)
        setTimeout(() => {
            toast.remove();
        }, 3500);
    },
    
    success(msg) { 
        this.show('success', msg); 
    },
    
    error(msg) { 
        this.show('error', msg); 
    }
};