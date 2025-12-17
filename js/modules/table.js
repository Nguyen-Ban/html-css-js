(function (global) {
    function renderTable(state, dom) {
        const { tableBody, totalRecordEl, pagingRangeEl, btnPrev, btnNext } = dom;
        const keyword = (state.filterKeyword || '').toLowerCase();

        const filteredData = state.candidates.filter(c => (
            c.CandidateName?.toLowerCase().includes(keyword) ||
            c.Mobile?.toLowerCase?.().includes?.(keyword) || c.Mobile?.includes?.(keyword) ||
            c.Email?.toLowerCase().includes(keyword) ||
            c.ChannelName?.toLowerCase().includes(keyword) ||
            c.RecruitmentName?.toLowerCase().includes(keyword)
        ));

        totalRecordEl.textContent = filteredData.length;

        const totalPages = Math.ceil(filteredData.length / state.pageSize) || 1;
        state.currentPage = Math.min(Math.max(state.currentPage, 1), totalPages);

        const start = (state.currentPage - 1) * state.pageSize;
        const end = start + state.pageSize;
        const pageData = filteredData.slice(start, end);

        pagingRangeEl.textContent = filteredData.length
            ? `${start + 1} - ${Math.min(end, filteredData.length)} bản ghi`
            : '0 bản ghi';

        btnPrev.classList.toggle('disabled', state.currentPage === 1);
        btnNext.classList.toggle('disabled', state.currentPage === totalPages);

        tableBody.innerHTML = '';

        if (!pageData.length) {
            tableBody.innerHTML = `
                <tr>
                    <td colspan="23" style="text-align:center; padding:20px">Không có dữ liệu</td>
                </tr>`;
            return;
        }

        const safe = (v) => (v === null || v === undefined || v === '' ? '--' : v);
        const fmtDate = (iso) => {
            if (!iso) return '--';
            const d = new Date(iso);
            if (isNaN(d)) return '--';
            return d.toLocaleDateString('vi-VN');
        };

        pageData.forEach(item => {
            const source = safe(item.ChannelName ?? item.Source);
            const statusDisplay = safe(item.RecruitmentRoundName ?? item.CandidateStatusName ?? item.DisplayStatus ?? (item.IsNew ? 'Mới' : 'Ứng tuyển'));
            const campaign = safe(item.RecruitmentCampaignNames ?? item.Campaign);
            const jobPos = safe(item.JobPositionName);
            const recruitName = safe(item.RecruitmentName);
            const score = safe(item.Score);
            const applyDate = fmtDate(item.ApplyDate);
            const degree = safe(item.EducationDegreeName);
            const eduPlace = safe(item.EducationPlaceName);
            const major = safe(item.EducationMajorName);
            const recentWork = safe(item.WorkPlaceRecent);
            const hrPerson = safe(item.AttractivePersonnel);
            const orgUnit = safe(item.OrganizationUnitName);
            const overall = (item.Overall !== null && item.Overall !== undefined) ? `${item.Overall}%` : '--';
            const area = safe(item.AreaName);
            const presenter = safe(item.PresenterName);
            const intakeInfo = (item.ProbationInfoStatus === 1) ? 'Đã gửi' : (item.ProbationInfoStatus === 0 ? 'Chưa gửi' : '--');
            const talentPool = (item.IsTalentPoolDetail === 1) ? 'Có' : (item.IsTalentPoolDetail === 0 ? 'Không' : '--');

            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td class="col-checkbox text-align-center"><input type="checkbox"></td>
                <td>${safe(item.Mobile)}</td>
                <td>${source}</td>
                <td>
                    <div class="grid-cell display-flex align-items-center">
                        <div class="cell-info display-flex flex-direction-column justify-content-center gap-2">
                            <div class="text-primary-bold">${safe(item.CandidateName)}</div>
                            ${statusDisplay !== '--' ? `
                            <div class="display-flex">
                                <div class="icon icon-tick"></div>
                                <div class="candidate-status">${statusDisplay}</div>
                            </div>` : ''}
                        </div>
                    </div>
                </td>
                <td>${safe(item.Email)}</td>
                <td>${campaign}</td>
                <td>${jobPos}</td>
                <td>${recruitName}</td>
                <td>${statusDisplay}</td>
                <td>${score}</td>
                <td>${applyDate}</td>
                <td>${degree}</td>
                <td>${eduPlace}</td>
                <td>${major}</td>
                <td>${recentWork}</td>
                <td>${hrPerson}</td>
                <td>${orgUnit}</td>
                <td>${overall}</td>
                <td>${area}</td>
                <td>${presenter}</td>
                <td>${intakeInfo}</td>
                <td>${source}</td>
                <td>${talentPool}</td>
            `;
            tableBody.appendChild(tr);
        });
    }

    global.TableModule = { renderTable };
})(window);
