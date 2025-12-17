(function (global) {
    function init({ sidebar, sidebarItems, btnToggleSidebar }) {
        if (!sidebar || !sidebarItems || !btnToggleSidebar) return;

        const isCollapsed = StorageUtils.getSidebarState();
        if (isCollapsed) {
            sidebar.classList.add('collapsed');
        }

        const savedIndex = StorageUtils.getActiveSidebarIndex();
        const initialIndex = savedIndex >= 0 && savedIndex < sidebarItems.length ? savedIndex : 0;
        sidebarItems.forEach((el, i) => el.classList.toggle('active', i === initialIndex));

        btnToggleSidebar.addEventListener('click', () => {
            sidebar.classList.toggle('collapsed');
            StorageUtils.saveSidebarState(sidebar.classList.contains('collapsed'));
        });

        sidebarItems.forEach((item, index) => {
            item.addEventListener('click', () => {
                sidebarItems.forEach(el => el.classList.remove('active'));
                item.classList.add('active');
                StorageUtils.saveActiveSidebarIndex(index);
            });
        });
    }

    global.SidebarModule = { init };
})(window);
