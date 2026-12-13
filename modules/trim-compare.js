/**
 * Auto 28 — Trim Comparison Interactive Module (v2.9.0)
 * Handles:
 *  1) Diff-only toggle on Spoke comparison pages & Hub cross-model comparator
 *  2) Mobile 2-column trim picker (zero horizontal scroll on 375px)
 *  3) Hub (/so-sanh-xe) free cross-model 2–3 trim comparator powered by window.AUTO28_TRIMS_DATA
 *  4) Funnel tracking via window.Auto28Tracking.trackEvent()
 */
(function () {
    'use strict';

    function escapeHtml(str) {
        return String(str == null ? '' : str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function trackCompareEvent(eventName, params) {
        if (window.Auto28Tracking && typeof window.Auto28Tracking.trackEvent === 'function') {
            window.Auto28Tracking.trackEvent(eventName, params || {});
        }
    }

    function initSpokeCompareShell() {
        const shell = document.getElementById('spoke-compare-shell');
        if (!shell) return;

        const diffCheckbox = document.getElementById('compare-diff-only');
        const diffCounter = document.getElementById('compare-diff-counter');
        const selectA = document.getElementById('mobile-compare-col-a');
        const selectB = document.getElementById('mobile-compare-col-b');
        const mobileRowsContainer = document.getElementById('mobile-spec-rows');
        const tableRows = Array.from(shell.querySelectorAll('.trim-spec-table tbody tr'));
        const pageSlug = shell.getAttribute('data-compare-slug') || '';

        function updateDesktopCounter() {
            if (!diffCounter) return;
            const total = tableRows.length;
            const diffCount = tableRows.filter(r => r.classList.contains('is-diff')).length;
            if (diffCheckbox && diffCheckbox.checked) {
                diffCounter.textContent = `Đang hiện ${diffCount} / ${total} điểm khác biệt`;
            } else {
                diffCounter.textContent = `Hiển thị đủ ${total} hạng mục (${diffCount} điểm khác biệt)`;
            }
        }

        function renderMobilePair() {
            if (!mobileRowsContainer || !tableRows.length) return;
            const idxA = selectA ? parseInt(selectA.value, 10) : 0;
            const idxB = selectB ? parseInt(selectB.value, 10) : 1;
            const ths = Array.from(shell.querySelectorAll('.trim-spec-table thead th')).slice(1);
            const nameA = (ths[idxA] && ths[idxA].getAttribute('data-trim-short')) || 'Bản 1';
            const nameB = (ths[idxB] && ths[idxB].getAttribute('data-trim-short')) || 'Bản 2';

            const html = tableRows.map((tr) => {
                const labelText = tr.getAttribute('data-row-label') || '';
                const cells = Array.from(tr.querySelectorAll('td')).slice(1);
                const valA = (cells[idxA] && cells[idxA].textContent.trim()) || '—';
                const valB = (cells[idxB] && cells[idxB].textContent.trim()) || '—';
                const isPairDiff = valA.toLowerCase() !== valB.toLowerCase();
                return `
                    <div class="mobile-spec-item ${isPairDiff ? 'is-diff' : 'is-same'}">
                        <div class="mobile-spec-label">
                            <span>${escapeHtml(labelText)}</span>
                            ${isPairDiff ? '<span class="mobile-diff-pill">Khác biệt</span>' : ''}
                        </div>
                        <div class="mobile-spec-pair">
                            <div class="mobile-spec-cell">
                                <strong>${escapeHtml(nameA)}</strong>
                                ${escapeHtml(valA)}
                            </div>
                            <div class="mobile-spec-cell">
                                <strong>${escapeHtml(nameB)}</strong>
                                ${escapeHtml(valB)}
                            </div>
                        </div>
                    </div>
                `;
            }).join('');

            mobileRowsContainer.innerHTML = html;
        }

        if (diffCheckbox) {
            diffCheckbox.addEventListener('change', () => {
                shell.classList.toggle('diff-only-active', diffCheckbox.checked);
                updateDesktopCounter();
                trackCompareEvent('compare_diff_toggle', {
                    compare_slug: pageSlug,
                    diff_only: diffCheckbox.checked ? 'true' : 'false'
                });
            });
        }

        if (selectA) {
            selectA.addEventListener('change', () => {
                renderMobilePair();
                trackCompareEvent('compare_mobile_pair_change', {
                    compare_slug: pageSlug,
                    col_a: selectA.value,
                    col_b: selectB ? selectB.value : '1'
                });
            });
        }
        if (selectB) {
            selectB.addEventListener('change', () => {
                renderMobilePair();
                trackCompareEvent('compare_mobile_pair_change', {
                    compare_slug: pageSlug,
                    col_a: selectA ? selectA.value : '0',
                    col_b: selectB.value
                });
            });
        }

        shell.querySelectorAll('.trim-card-cta').forEach((btn) => {
            btn.addEventListener('click', () => {
                trackCompareEvent('compare_trim_cta', {
                    compare_slug: pageSlug,
                    trim_name: btn.getAttribute('data-trim-name') || ''
                });
            });
        });

        updateDesktopCounter();
        renderMobilePair();
    }

    function initHubCrossComparator() {
        const hubShell = document.getElementById('hub-cross-compare');
        if (!hubShell || !window.AUTO28_TRIMS_DATA) return;

        const trims = window.AUTO28_TRIMS_DATA.CROSS_COMPARE_TRIMS || [];
        const rows = window.AUTO28_TRIMS_DATA.CROSS_COMPARE_ROWS || [];
        if (!trims.length || !rows.length) return;

        const trimById = {};
        trims.forEach((t) => { trimById[t.id] = t; });

        const sel1 = document.getElementById('hub-select-1');
        const sel2 = document.getElementById('hub-select-2');
        const sel3 = document.getElementById('hub-select-3');
        const diffCheckbox = document.getElementById('hub-diff-only');
        const diffCounter = document.getElementById('hub-diff-counter');
        const tableHead = document.getElementById('hub-table-head');
        const tableBody = document.getElementById('hub-table-body');
        const mobileRows = document.getElementById('hub-mobile-rows');
        const presetBtns = Array.from(document.querySelectorAll('.hub-preset-pill'));

        function populateSelect(sel, defaultId, allowEmpty) {
            if (!sel) return;
            const optionsHtml = (allowEmpty ? '<option value="">— Không chọn (so 2 xe) —</option>' : '') +
                trims.map((t) => `<option value="${escapeHtml(t.id)}"${t.id === defaultId ? ' selected' : ''}>${escapeHtml(t.name)}</option>`).join('');
            sel.innerHTML = optionsHtml;
        }

        populateSelect(sel1, 'vf6-plus', false);
        populateSelect(sel2, 'vf7-eco', false);
        populateSelect(sel3, 'lux-a-pre', true);

        function renderHubComparison() {
            const selected = [
                sel1 && trimById[sel1.value],
                sel2 && trimById[sel2.value],
                sel3 && sel3.value && trimById[sel3.value]
            ].filter(Boolean);

            if (selected.length < 2) return;

            if (tableHead) {
                tableHead.innerHTML = `<tr>
                    <th scope="col">Tiêu chí so sánh</th>
                    ${selected.map((t) => `<th scope="col">${escapeHtml(t.name)}<span class="trim-th-sub"><a href="${escapeHtml(t.compareUrl)}" style="color:#2563EB;text-decoration:none;font-weight:700;">Xem chi tiết →</a></span></th>`).join('')}
                </tr>`;
            }

            let diffCount = 0;
            const bodyHtml = rows.map((row) => {
                const vals = selected.map((t) => String(t[row.key] || '—'));
                const uniqueVals = new Set(vals.map((v) => v.trim().toLowerCase()));
                const isDiff = uniqueVals.size > 1;
                if (isDiff) diffCount++;
                return `<tr class="${isDiff ? 'is-diff' : 'is-same'}">
                    <td>${escapeHtml(row.label)}</td>
                    ${vals.map((v) => `<td>${escapeHtml(v)}</td>`).join('')}
                </tr>`;
            }).join('');

            if (tableBody) {
                tableBody.innerHTML = bodyHtml + `
                    <tr>
                        <td>Kho xe sẵn giao</td>
                        ${selected.map((t) => `<td><a href="/${escapeHtml(t.modelSlug)}" class="trim-card-cta" style="min-height:42px;padding:0.5rem 1rem;">Xem kho ${escapeHtml(t.name.replace(/^VinFast\s+/i, ''))} →</a></td>`).join('')}
                    </tr>
                `;
            }

            if (mobileRows) {
                const pair = selected.slice(0, 2);
                mobileRows.innerHTML = rows.map((row) => {
                    const valA = String(pair[0][row.key] || '—');
                    const valB = String(pair[1][row.key] || '—');
                    const isPairDiff = valA.trim().toLowerCase() !== valB.trim().toLowerCase();
                    return `
                        <div class="mobile-spec-item ${isPairDiff ? 'is-diff' : 'is-same'}">
                            <div class="mobile-spec-label">
                                <span>${escapeHtml(row.label)}</span>
                                ${isPairDiff ? '<span class="mobile-diff-pill">Khác biệt</span>' : ''}
                            </div>
                            <div class="mobile-spec-pair">
                                <div class="mobile-spec-cell">
                                    <strong>${escapeHtml(pair[0].name.replace(/^VinFast\s+/i, ''))}</strong>
                                    ${escapeHtml(valA)}
                                </div>
                                <div class="mobile-spec-cell">
                                    <strong>${escapeHtml(pair[1].name.replace(/^VinFast\s+/i, ''))}</strong>
                                    ${escapeHtml(valB)}
                                </div>
                            </div>
                        </div>
                    `;
                }).join('');
            }

            if (diffCounter) {
                const isOnlyDiff = diffCheckbox && diffCheckbox.checked;
                diffCounter.textContent = isOnlyDiff
                    ? `Đang hiện ${diffCount} / ${rows.length} điểm khác biệt`
                    : `Hiển thị đủ ${rows.length} hạng mục (${diffCount} điểm khác biệt)`;
            }
        }

        [sel1, sel2, sel3].forEach((sel) => {
            if (!sel) return;
            sel.addEventListener('change', () => {
                presetBtns.forEach((b) => b.classList.remove('active'));
                renderHubComparison();
                trackCompareEvent('compare_hub_select', {
                    trim_1: sel1 ? sel1.value : '',
                    trim_2: sel2 ? sel2.value : '',
                    trim_3: sel3 ? sel3.value : ''
                });
            });
        });

        if (diffCheckbox) {
            diffCheckbox.addEventListener('change', () => {
                hubShell.classList.toggle('diff-only-active', diffCheckbox.checked);
                renderHubComparison();
            });
        }

        presetBtns.forEach((btn) => {
            btn.addEventListener('click', () => {
                const pairStr = btn.getAttribute('data-preset') || '';
                const ids = pairStr.split(',').map((s) => s.trim());
                if (sel1 && ids[0] && trimById[ids[0]]) sel1.value = ids[0];
                if (sel2 && ids[1] && trimById[ids[1]]) sel2.value = ids[1];
                if (sel3) sel3.value = (ids[2] && trimById[ids[2]]) ? ids[2] : '';
                presetBtns.forEach((b) => b.classList.toggle('active', b === btn));
                renderHubComparison();
                trackCompareEvent('compare_hub_preset', { preset: pairStr });
            });
        });

        renderHubComparison();
    }

    function initTrimCompare() {
        initSpokeCompareShell();
        initHubCrossComparator();
    }

    window.initTrimCompare = initTrimCompare;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initTrimCompare);
    } else {
        initTrimCompare();
    }
})();
