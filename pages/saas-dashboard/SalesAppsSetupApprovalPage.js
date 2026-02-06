const { expect } = require("@playwright/test");

class salesAppsSetupApprovalPage{
    constructor(page){
        this.page = page;
        this.env = process.env.ENV;
        this.url = process.env[this.env+'_SAAS_DASHBOARD_URL'];

        this.toggle_persetujuan_pesanan_btn = '[data-testid="approval-setup-form__toggle"]';
        this.approval_form = '[data-testid="approval-setup-form"]';
        this.approval_levels = '[data-testid="dashboard__approval-level-form-index"]';
        this.approval_section_1 = '[data-testid="approval-setup-form__section__level-1"]';
        this.approval_section_2 = '[data-testid="approval-setup-form__section__level-2"]';
        this.approval_section_3 = '[data-testid="approval-setup-form__section__level-3"]';
        this.popup_confirmation = '[data-testid="approval-setup-form__disable-drawer-modal"]';
        this.ya_non_aktifkan_button = '[data-testid="approval-setup-form__disable-drawer-modal__button__save"]';
        this.summary_section = '[data-testid="dashboard__approval-summary"]';
        this.level_summary = '[data-testid="dashboard__approval-summary__text"]';
        this.approval_level_form = '[data-testid="dashboard__approval-level-form"]';
        this.approver_name_field = '[data-testid="dashboard__approval-level-form__select__approver"]';
        this.simpan_button = '[data-testid="approval-setup-form__button__submit"]';
        this.success_snackbar_approval_setup = '[data-testid="approval-setup-form__notification__success-update-approval-schema"]';
        this.tambah_level_approver_button = '[data-testid="approval-setup-form__button__add-level"]';
        this.hapus_level_button = '[data-testid="dashboard__approval-level-form__button__remove-level"]';
        this.toggle_aktifkan_nilai_transaksi = '[data-testid="dashboard__approval-level-form__toggle__amount"]';
        this.nilai_transaksi_field = '[data-testid="dashboard__approval-level-form__input__min-amount"]';
        this.popup_confirmation_approval_setup = '[data-testid="approval-setup-form__title"]';
        this.simpan_button_confirmation_popup = '[data-testid="approval-setup-form__button__save"]';
        this.error_message_salesperson_last_approver = '[data-testid="undefined__error"]';
        this.approval_list = '[data-testid="dashboard__approval-level-form__options__approver"]';
    }

    async userTurnOffPersetujuanPesanan() {
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP userValidateSetupApproverIsOff-----");
        console.log("=========================================");

        const toggle_persetujuan_pesanan = this.page.locator(this.toggle_persetujuan_pesanan_btn);
        await toggle_persetujuan_pesanan.waitFor({ state: 'visible', timeout: 10000 });
        if ((await toggle_persetujuan_pesanan.getAttribute('aria-checked')) === 'true') {
            await this.page.click(this.toggle_persetujuan_pesanan_btn)

            expect(this.page.locator(this.popup_confirmation)).toBeVisible();
            await this.page.click(this.ya_non_aktifkan_button);
            await this.page.waitForTimeout(1000);
            console.log('Toggle Persetujuan Pesanan is now OFF');
        } else {
            console.log('Toggle Persetujuan Pesanan is already OFF');
        }
        expect(this.page.locator(this.approval_section_1)).not.toBeVisible();
        expect(this.page.locator(this.toggle_persetujuan_pesanan_btn)).toHaveAttribute('aria-checked', 'false');
        expect(this.page.locator(this.summary_section)).toHaveText('Belum ada ringkasan');
    }

    async userTurnOnPersetujuanPesanan() {
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP userTurnOnPersetujuanPesanan-----");
        console.log("=========================================");

        const toggle_persetujuan_pesanan = this.page.locator(this.toggle_persetujuan_pesanan_btn);

        if ((await toggle_persetujuan_pesanan.getAttribute('aria-checked')) === 'false') {
            await this.page.waitForTimeout(3000);
            await toggle_persetujuan_pesanan.click();
            console.log('Toggle Persetujuan Pesanan is now ON');
            await this.page.waitForTimeout(1000);
        } else {
            console.log('Toggle Persetujuan Pesanan is already ON');
        } 
        await expect(this.page.locator(this.approval_form)).toBeVisible();
        await expect(this.page.locator(this.level_summary)).toHaveText('Semua pesanan akan membutuhkan persetujuan dari ...');
    }

    async userChooseApproverNameLevel1(approval_data) {
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP userChooseApproverNameLevel1-----");
        console.log("=========================================");

        await this.page.click(this.approver_name_field + '>> nth=0');
        await this.page.locator(`text="${approval_data.approver_name_1}"`).click();
    }

    async userChooseApproverNameLevel2(approval_data) {
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP userChooseApproverNameLevel2-----");
        console.log("=========================================");

        await this.page.locator(this.approval_level_form + '>> nth=1').waitFor({ state: 'visible' });
        await this.page.click(this.approver_name_field + '>> nth=1');
        await this.page.locator(`text="${approval_data.approver_name_2}"`).click();
    }

    async userChooseApproverNameLevel3(approval_data) {
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP userChooseApproverNameLevel3-----");
        console.log("=========================================");

        await this.page.locator(this.approval_level_form + '>> nth = 2').waitFor({ state: 'visible' });
        await this.page.click(this.approver_name_field + '>> nth=2');
        await this.page.locator(`text="${approval_data.approver_name_3}"`).click();
    }

    async userClickSimpanButton() {
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP userClickSimpanButton-----");
        console.log("=========================================");

        await this.page.click(this.simpan_button);
        await this.page.locator(this.popup_confirmation_approval_setup).waitFor({ state: 'visible' });
        await this.page.click(this.simpan_button_confirmation_popup);
        await this.page.waitForTimeout(3000);
        const successMessage = await this.page.locator(this.success_snackbar_approval_setup).textContent();
        console.log(`Success message: ${successMessage}`);
        expect(successMessage).toContain('Pengaturan persetujuan pesanan berhasil disimpan!');
    }

    async userClickTambahLevelApproverButton() {
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP userClickTambahLevelApproverButton-----");
        console.log("=========================================");

        await this.page.click(this.tambah_level_approver_button);
        await this.page.waitForTimeout(2000);
    }

    async userRemovesApproverLevel2(approval_data) {
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP userClickRemoveApproverLevel2-----");
        console.log("=========================================");

        await this.page.click(this.hapus_level_button + '>> nth=0');
        await expect(this.page.locator(`text="${approval_data.approver_name_2}"`)).not.toBeVisible();

        console.log("Approval level 2 is removed, only level 1 and 3 are visible");
    }

    async userClickRemoveApproverLevel3() {
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP userClickRemoveApproverLevel3-----");
        console.log("=========================================");

        await this.page.click(this.hapus_level_button + '>> nth=1');

        await expect(this.page.locator(this.approval_section_3)).not.toBeVisible();
        await expect(this.page.locator(this.approval_section_2)).toBeVisible();
        await expect(this.page.locator(this.approval_section_1)).toBeVisible();
        console.log("Approval level 3 is removed, only level 1 and 2 is visible");
    }

    async userTurnOnAktifkanNilaiTransaksi() {
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP userTurnOnAktifkanNilaiTransaksi-----");
        console.log("=========================================");

        await this.page.click(this.toggle_aktifkan_nilai_transaksi);
        await expect(this.page.locator(this.nilai_transaksi_field)).toBeVisible();
        console.log("Toggle Aktifkan Nilai Transaksi is now ON");
    }

    async userInputNilaiTransaksiLevel2(approval_data) {
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP userInputNilaiTransaksiLevel2-----");
        console.log("=========================================");

        await this.page.fill(this.nilai_transaksi_field + '>> nth=0', approval_data.nilai_transaksi_level2);
    }

    async userInputNilaiTransaksiLevel3(approval_data) {
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP userInputNilaiTransaksiLevel3-----");
        console.log("=========================================");

        await this.page.fill(this.nilai_transaksi_field + '>> nth=1', approval_data.nilai_transaksi_level3);
    }

    async userValidateApprovalSummaryLevel1(approval_data) {
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP userValidateApprovalSummaryLevel1-----");
        console.log("=========================================");

        const level_summary_text = await this.page.textContent(this.level_summary);
        console.log("Summary point 1: " + level_summary_text);
        expect(level_summary_text).toContain(`Semua pesanan akan membutuhkan persetujuan dari ${approval_data.approver_name_1}`);
    }

    async userValidateApprovalSummaryLevel2(approval_data) {
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP userValidateApprovalSummaryLevel2-----");
        console.log("=========================================");

        const level_summary_text_1 = await this.page.textContent(this.level_summary + '>> nth=0');
        console.log("Summary point 1: " + level_summary_text_1);

        if (approval_data.nilai_transaksi_level2 > 0){
            const level_summary_text_2 = await this.page.textContent(this.level_summary + '>> nth=1');
            console.log("Summary point 2: " + level_summary_text_2);

            const nilaiFormatted_level_2 = approval_data.nilai_transaksi_level2.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
            console.log("Nilai transaksi level 2 formatted: " + nilaiFormatted_level_2);
            expect(level_summary_text_1).toContain(`Semua pesanan dengan nominal kurang dari Rp${nilaiFormatted_level_2} akan membutuhkan persetujuan dari ${approval_data.approver_name_1}`);
            expect(level_summary_text_2).toContain(`Pesanan dengan nilai transaksi lebih dari Rp${nilaiFormatted_level_2} membutuhkan persetujuan ${approval_data.approver_name_1} dan ${approval_data.approver_name_2}`);
        } else {
            expect(level_summary_text_1).toContain(`Semua pesanan akan membutuhkan persetujuan dari ${approval_data.approver_name_1} dan ${approval_data.approver_name_2}`);
        }
    }

    async userValidateApprovalSummaryLevel3(approval_data) {
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP userValidateApprovalSummaryLevel3-----");
        console.log("=========================================");

        const level_summary_text_1 = await this.page.textContent(this.level_summary + '>> nth=0');
        console.log("Summary point 1: " + level_summary_text_1);

        if (approval_data.nilai_transaksi_level2 > 0 && approval_data.nilai_transaksi_level3 > 0){
            const level_summary_text_2 = await this.page.textContent(this.level_summary + '>> nth=1');
            console.log("Summary point 2: " + level_summary_text_2);
            const level_summary_text_3 = await this.page.textContent(this.level_summary + '>> nth=2');
            console.log("Summary point 3: " + level_summary_text_3);

            const nilaiFormatted_level_2 = approval_data.nilai_transaksi_level2.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
            console.log("Nilai transaksi level 2 formatted: " + nilaiFormatted_level_2);
            const nilaiFormatted_level_3 = approval_data.nilai_transaksi_level3.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
            console.log("Nilai transaksi level 3 formatted: " + nilaiFormatted_level_3);

            // Validate level 1 summary
            expect(level_summary_text_1).toContain(`Semua pesanan dengan nominal kurang dari Rp${nilaiFormatted_level_2}`);
            expect(level_summary_text_1).toContain(`akan membutuhkan persetujuan dari`);
            expect(level_summary_text_1).toContain(approval_data.approver_name_1);
            
            // Validate level 2 summary
            expect(level_summary_text_2).toContain(`Pesanan dengan nilai transaksi lebih dari Rp${nilaiFormatted_level_2} hingga Rp${nilaiFormatted_level_3}`);
            expect(level_summary_text_2).toContain(`membutuhkan persetujuan`);
            expect(level_summary_text_2).toContain(approval_data.approver_name_1);
            expect(level_summary_text_2).toContain(approval_data.approver_name_2);
            
            // Validate level 3 summary
            expect(level_summary_text_3).toContain(`Pesanan dengan nilai transaksi lebih dari Rp${nilaiFormatted_level_3}`);
            expect(level_summary_text_3).toContain(`membutuhkan persetujuan`);
            expect(level_summary_text_3).toContain(approval_data.approver_name_1);
            expect(level_summary_text_3).toContain(approval_data.approver_name_2);
            expect(level_summary_text_3).toContain(approval_data.approver_name_3);
        } else{
            expect(level_summary_text_1).toContain(`Semua pesanan akan membutuhkan persetujuan dari ${approval_data.approver_name_1}, ${approval_data.approver_name_2} dan ${approval_data.approver_name_3}`);
        }
    }

    async userValidateErrorMessageSalespersonLastApprover(){
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP userValidateErrorMessageSalespersonLastApprover-----");
        console.log("=========================================");

        const errorMessage = await this.page.textContent(this.error_message_salesperson_last_approver);
        console.log(`Error message: ${errorMessage}`);
        expect(errorMessage).toContain('Approver terakhir tidak boleh Salesperson. Pilih Approver lainnya.');
    }

    async userValidateNoSalespersonInLastApprover(){
        console.log("=========================================");
        console.log("------ANDA BERADA DI STEP userValidateNoSalespersonInLastApprover-----");
        console.log("=========================================");

        await this.page.locator(this.approval_level_form + '>> nth=2').waitFor({ state: 'visible' });
        await this.page.click(this.approver_name_field + '>> nth=2');

        //Validate Salesperson not in the approver list
        const approvalItems = this.page.locator(`${this.approval_list} >> li`);
        await expect(approvalItems.filter({ hasText: /Salesperson/i })).toHaveCount(0);
        console.log("Salesperson tidak ditemukan di approver list pada level terakhir (as expected)");
    }

}
module.exports = {salesAppsSetupApprovalPage};