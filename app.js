(() => {
  'use strict';

  const STORAGE_KEY = 'staysync_state_v1';
  const TOTAL_BEDS = 45;
  const CUTOFFS = {
    breakfast: 7 * 60,
    lunch: 11 * 60,
    dinner: 16 * 60
  };

  const I18N = {
    en: {
      pgSubtitle: 'Kaveri PG • 45 Beds',
      roleResident: 'Resident',
      roleCook: 'Cook',
      roleWarden: 'Warden',
      navHome: 'Home',
      navMeals: 'Meals',
      navRepairs: 'Repairs',
      navRent: 'Rent',
      navQueue: 'Queue',
      navNotices: 'Notices',
      navQr: 'Room QR',
      demoBypassLabel: 'Demo Mode: Bypass Cutoff Lock',
      demoBypassDesc: "Allow toggling Today's meals even after cutoff time",
      resetDemo: 'Reset Demo Data',
      demoResetDone: 'Demo data reset to 45-bed initial state',
      demoResidentPrefix: 'Demo Resident',
      roomWord: 'Room',
      bedWord: 'Bed',
      today: 'Today',
      tomorrow: 'Tomorrow',
      todaysMeals: "Today's Meal Status",
      activeTickets: 'Active Maintenance Tickets',
      monthRent: 'Current Month Rent',
      optedInCountSuffix: 'opted in',
      activeCountSuffix: 'active',
      allResolved: 'All clear',
      paid: 'Paid',
      pending: 'Pending',
      pinnedNotices: 'Pinned Notice Board',
      noNotices: 'No pinned notices right now.',
      cutoffBanner: 'Mark by 7:00 AM for Breakfast • 11:00 AM for Lunch • 4:00 PM for Dinner',
      localTimePrefix: 'Local time',
      bypassActivePill: 'Bypass ON',
      breakfast: 'Breakfast',
      lunch: 'Lunch',
      dinner: 'Dinner',
      mealWindows: {
        breakfast: '7:30 – 9:30 AM • Cutoff 7:00 AM',
        lunch: '12:30 – 2:30 PM • Cutoff 11:00 AM',
        dinner: '7:30 – 9:30 PM • Cutoff 4:00 PM'
      },
      optedIn: 'Opted In',
      skipped: 'Skipped',
      locked: 'Locked',
      tapToOptIn: 'Tap to Opt In',
      tapToOptOut: 'Eating • Tap to Skip',
      cutoffPassed: 'Cutoff passed',
      reportIssue: 'Report Maintenance Issue',
      simulateQrScan: 'Simulate QR Scan (Room 204)',
      qrSimHint: 'Test room QR flow without a camera',
      roomNumber: 'Room Number',
      autofilledQr: 'Auto-filled via Room QR',
      category: 'Category',
      description: 'Short Description',
      descPlaceholder: 'Describe the issue (e.g., Tap leaking in bathroom)',
      submitTicket: 'Submit Ticket',
      myTickets: 'My Tickets',
      noTickets: 'No maintenance tickets yet.',
      created: 'Created',
      updated: 'Updated',
      catPlumbing: 'Plumbing',
      catElectrical: 'Electrical',
      catWifi: 'Wi-Fi',
      catHousekeeping: 'Housekeeping',
      statusOpen: 'Open',
      statusProgress: 'In Progress',
      statusResolved: 'Resolved',
      rentDetails: 'Rent Breakdown',
      baseRent: 'Base Rent',
      electricityShare: 'Electricity Share',
      totalDue: 'Total Due',
      dueDate: 'Due Date',
      downloadReceipt: 'Download Receipt',
      receiptLockedNote: 'Payment pending — receipt unlocks after the Warden marks your rent as Paid.',
      receiptPaidPrefix: 'Paid on',
      kitchenHeadcount: 'Kitchen Headcount',
      bedsTotal: '45 Beds Total',
      plates: 'Plates',
      skippedLower: 'skipped',
      finalCountLocked: 'Final Count Locked',
      liveUpdating: 'Live Updating',
      demoBypassShort: 'Demo Bypass',
      maintenanceQueue: 'Maintenance Queue',
      filterAll: 'All',
      startWork: 'Start Work',
      markResolved: 'Mark Resolved',
      reopenTicket: 'Reopen',
      rentTracker: 'Rent Tracker',
      searchPlaceholder: 'Search room or resident...',
      markPaid: 'Mark Paid',
      markPending: 'Mark Pending',
      postNotice: 'Post Notice',
      noticeTitle: 'Notice Title',
      noticeCategory: 'Category',
      noticeBody: 'Announcement Message',
      publishNotice: 'Publish Pinned Notice',
      activeNotices: 'Active Pinned Notices',
      remove: 'Remove',
      qrGenerator: 'Room QR Sticker Generator',
      enterRoomQr: 'Enter Room Number',
      qrStickerCta: 'Scan to Report Maintenance',
      printSticker: 'Print Sticker',
      testQrLink: 'Test QR Link',
      printSavePdf: 'Print / Save as PDF',
      close: 'Close',
      receiptTitle: 'Rent Receipt',
      errRoomRequired: 'Enter a valid room number.',
      errDescRequired: 'Add a short description of the issue.',
      errNoticeRequired: 'Enter both a title and message for the notice.'
    },
    kn: {
      pgSubtitle: 'ಕಾವೇರಿ ಪಿಜಿ • 45 ಬೆಡ್‌ಗಳು',
      roleResident: 'ನಿವಾಸಿ',
      roleCook: 'ಅಡುಗೆಯವರು',
      roleWarden: 'ವಾರ್ಡನ್',
      navHome: 'ಮುಖಪುಟ',
      navMeals: 'ಊಟ',
      navRepairs: 'ದೂರುಗಳು',
      navRent: 'ಬಾಡಿಗೆ',
      navQueue: 'ಸರತಿ',
      navNotices: 'ಸೂಚನೆ',
      navQr: 'ರೂಮ್ QR',
      demoBypassLabel: 'ಡೆಮೋ ಮೋಡ್: ಸಮಯದ ಲಾಕ್ ತೆಗೆಯಿರಿ',
      demoBypassDesc: 'ಸಮಯ ಮುಗಿದ ನಂತರವೂ ಇಂದಿನ ಊಟ ಬದಲಿಸಲು ಅನುಮತಿಸಿ',
      resetDemo: 'ಡೆಮೋ ಡೇಟಾ ಮರುಹೊಂದಿಸಿ',
      demoResetDone: 'ಡೆಮೋ ಡೇಟಾ ಆರಂಭಿಕ ಸ್ಥಿತಿಗೆ ಮರುಹೊಂದಿಸಲಾಗಿದೆ',
      demoResidentPrefix: 'ಡೆಮೋ ನಿವಾಸಿ',
      roomWord: 'ರೂಮ್',
      bedWord: 'ಬೆಡ್',
      today: 'ಇಂದು',
      tomorrow: 'ನಾಳೆ',
      todaysMeals: 'ಇಂದಿನ ಊಟದ ಸ್ಥಿತಿ',
      activeTickets: 'ಸಕ್ರಿಯ ದೂರುಗಳು',
      monthRent: 'ತಿಂಗಳ ಬಾಡಿಗೆ',
      optedInCountSuffix: 'ಆಯ್ಕೆ ಮಾಡಲಾಗಿದೆ',
      activeCountSuffix: 'ಸಕ್ರಿಯ',
      allResolved: 'ಎಲ್ಲಾ ಸರಿಯಾಗಿದೆ',
      paid: 'ಪಾವತಿಸಲಾಗಿದೆ',
      pending: 'ಬಾಕಿ ಇದೆ',
      pinnedNotices: 'ಪ್ರಮುಖ ಸೂಚನೆಗಳು',
      noNotices: 'ಸದ್ಯಕ್ಕೆ ಯಾವುದೇ ಸೂಚನೆಗಳಿಲ್ಲ.',
      cutoffBanner: 'ತಿಂಡಿ: ಬೆಳಿಗ್ಗೆ 7:00 • ಮಧ್ಯಾಹ್ನ: 11:00 • ರಾತ್ರಿ: ಸಂಜೆ 4:00 ಒಳಗೆ ತಿಳಿಸಿ',
      localTimePrefix: 'ಸಮಯ',
      bypassActivePill: 'ಬೈಪಾಸ್ ಚಾಲೂ',
      breakfast: 'ತಿಂಡಿ',
      lunch: 'ಮಧ್ಯಾಹ್ನದ ಊಟ',
      dinner: 'ರಾತ್ರಿಯ ಊಟ',
      mealWindows: {
        breakfast: '7:30 – 9:30 AM • ಕೊನೆಯ ಸಮಯ 7:00 AM',
        lunch: '12:30 – 2:30 PM • ಕೊನೆಯ ಸಮಯ 11:00 AM',
        dinner: '7:30 – 9:30 PM • ಕೊನೆಯ ಸಮಯ 4:00 PM'
      },
      optedIn: 'ಊಟ ಬೇಕು',
      skipped: 'ಬೇಡ',
      locked: 'ಲಾಕ್ ಆಗಿದೆ',
      tapToOptIn: 'ಊಟ ಬೇಕು ಒತ್ತಿ',
      tapToOptOut: 'ಊಟ ಬೇಕು • ಬಿಡಲು ಒತ್ತಿ',
      cutoffPassed: 'ಸಮಯ ಮುಗಿದಿದೆ',
      reportIssue: 'ದೂರು ದಾಖಲಿಸಿ',
      simulateQrScan: 'QR ಸ್ಕ್ಯಾನ್ ಪರೀಕ್ಷಿಸಿ (ರೂಮ್ 204)',
      qrSimHint: 'ಕ್ಯಾಮೆರಾ ಇಲ್ಲದೆ QR ಹರಿವು ಪರೀಕ್ಷಿಸಿ',
      roomNumber: 'ರೂಮ್ ಸಂಖ್ಯೆ',
      autofilledQr: 'ರೂಮ್ QR ನಿಂದ ತುಂಬಲಾಗಿದೆ',
      category: 'ವಿಭಾಗ',
      description: 'ವಿವರಣೆ',
      descPlaceholder: 'ಸಮಸ್ಯೆಯನ್ನು ಬರೆಯಿರಿ (ಉದಾ: ನಲ್ಲಿಯಲ್ಲಿ ನೀರು ಸೋರುತ್ತಿದೆ)',
      submitTicket: 'ದೂರು ಸಲ್ಲಿಸಿ',
      myTickets: 'ನನ್ನ ದೂರುಗಳು',
      noTickets: 'ಯಾವುದೇ ದೂರುಗಳಿಲ್ಲ.',
      created: 'ದಾಖಲಾದ ಸಮಯ',
      updated: 'ನವೀಕರಿಸಿದ ಸಮಯ',
      catPlumbing: 'ಕೊಳಾಯಿ',
      catElectrical: 'ವಿದ್ಯುತ್',
      catWifi: 'ವೈ-ಫೈ',
      catHousekeeping: 'ಸ್ವಚ್ಛತೆ',
      statusOpen: 'ತೆರೆದಿದೆ',
      statusProgress: 'ಪ್ರಗತಿಯಲ್ಲಿದೆ',
      statusResolved: 'ಪರಿಹರಿಸಲಾಗಿದೆ',
      rentDetails: 'ಬಾಡಿಗೆ ವಿವರ',
      baseRent: 'ಮೂಲ ಬಾಡಿಗೆ',
      electricityShare: 'ವಿದ್ಯುತ್ ಪಾಲು',
      totalDue: 'ಒಟ್ಟು ಮೊತ್ತ',
      dueDate: 'ಕೊನೆಯ ದಿನಾಂಕ',
      downloadReceipt: 'ರಸೀದಿ ಡೌನ್‌ಲೋಡ್',
      receiptLockedNote: 'ಬಾಡಿಗೆ ಬಾಕಿ ಇದೆ — ವಾರ್ಡನ್ ಪಾವತಿ ಗುರುತಿಸಿದ ನಂತರ ರಸೀದಿ ಸಿಗುತ್ತದೆ.',
      receiptPaidPrefix: 'ಪಾವತಿ ದಿನಾಂಕ',
      kitchenHeadcount: 'ಅಡುಗೆಮನೆ ಲೆಕ್ಕ',
      bedsTotal: 'ಒಟ್ಟು 45 ಬೆಡ್‌ಗಳು',
      plates: 'ಪ್ಲೇಟ್‌ಗಳು',
      skippedLower: 'ಬೇಡವೆಂದವರು',
      finalCountLocked: 'ಅಂತಿಮ ಲೆಕ್ಕ ಲಾಕ್ ಆಗಿದೆ',
      liveUpdating: 'ಲೈವ್ ಅಪ್‌ಡೇಟ್ ಆಗುತ್ತಿದೆ',
      demoBypassShort: 'ಡೆಮೋ ಬೈಪಾಸ್',
      maintenanceQueue: 'ದೂರುಗಳ ಸರತಿ',
      filterAll: 'ಎಲ್ಲಾ',
      startWork: 'ಕೆಲಸ ಪ್ರಾರಂಭಿಸಿ',
      markResolved: 'ಪರಿಹರಿಸಿ',
      reopenTicket: 'ಮತ್ತೆ ತೆರೆಯಿರಿ',
      rentTracker: 'ಬಾಡಿಗೆ ಟ್ರ್ಯಾಕರ್',
      searchPlaceholder: 'ರೂಮ್ ಅಥವಾ ಹೆಸರು ಹುಡುಕಿ...',
      markPaid: 'ಪಾವತಿ ಗುರುತಿಸಿ',
      markPending: 'ಬಾಕಿ ಗುರುತಿಸಿ',
      postNotice: 'ಸೂಚನೆ ಪ್ರಕಟಿಸಿ',
      noticeTitle: 'ಸೂಚನೆ ಶೀರ್ಷಿಕೆ',
      noticeCategory: 'ವಿಭಾಗ',
      noticeBody: 'ಸೂಚನೆ ಸಂದೇಶ',
      publishNotice: 'ಸೂಚನೆ ಪ್ರಕಟಿಸಿ',
      activeNotices: 'ಸಕ್ರಿಯ ಸೂಚನೆಗಳು',
      remove: 'ತೆಗೆದುಹಾಕಿ',
      qrGenerator: 'ರೂಮ್ QR ಸ್ಟಿಕ್ಕರ್',
      enterRoomQr: 'ರೂಮ್ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ',
      qrStickerCta: 'ದೂರು ದಾಖಲಿಸಲು ಸ್ಕ್ಯಾನ್ ಮಾಡಿ',
      printSticker: 'ಸ್ಟಿಕ್ಕರ್ ಪ್ರಿಂಟ್',
      testQrLink: 'QR ಲಿಂಕ್ ಪರೀಕ್ಷಿಸಿ',
      printSavePdf: 'ಪ್ರಿಂಟ್ / PDF ಉಳಿಸಿ',
      close: 'ಮುಚ್ಚಿ',
      receiptTitle: 'ಬಾಡಿಗೆ ರಸೀದಿ',
      errRoomRequired: 'ಸರಿಯಾದ ರೂಮ್ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ.',
      errDescRequired: 'ಸಮಸ್ಯೆಯ ಸಣ್ಣ ವಿವರಣೆ ಬರೆಯಿರಿ.',
      errNoticeRequired: 'ಸೂಚನೆಗೆ ಶೀರ್ಷಿಕೆ ಮತ್ತು ಸಂದೇಶ ಎರಡನ್ನೂ ನಮೂದಿಸಿ.'
    },
    hi: {
      pgSubtitle: 'कावेरी पीजी • 45 बेड',
      roleResident: 'निवासी',
      roleCook: 'रसोइया',
      roleWarden: 'वार्डन',
      navHome: 'होम',
      navMeals: 'भोजन',
      navRepairs: 'मरम्मत',
      navRent: 'किराया',
      navQueue: 'कतार',
      navNotices: 'सूचनाएं',
      navQr: 'रूम QR',
      demoBypassLabel: 'डेमो मोड: समय लॉक हटाएं',
      demoBypassDesc: 'कटऑफ के बाद भी आज का भोजन बदलने की अनुमति दें',
      resetDemo: 'डेमो डेटा रीसेट करें',
      demoResetDone: 'डेमो डेटा प्रारंभिक स्थिति में रीसेट हो गया',
      demoResidentPrefix: 'डेमो निवासी',
      roomWord: 'कमरा',
      bedWord: 'बेड',
      today: 'आज',
      tomorrow: 'कल',
      todaysMeals: 'आज के भोजन की स्थिति',
      activeTickets: 'सक्रिय टिकट',
      monthRent: 'मासिक किराया',
      optedInCountSuffix: 'शामिल',
      activeCountSuffix: 'सक्रिय',
      allResolved: 'सब ठीक है',
      paid: 'भुगतान हो गया',
      pending: 'बकाया है',
      pinnedNotices: 'प्रमुख सूचनाएं',
      noNotices: 'अभी कोई पिन की गई सूचना नहीं है।',
      cutoffBanner: 'नाश्ता: सुबह 7:00 • दोपहर: 11:00 • रात: शाम 4:00 बजे तक चुनें',
      localTimePrefix: 'समय',
      bypassActivePill: 'बायपास चालू',
      breakfast: 'नाश्ता',
      lunch: 'दोपहर का खाना',
      dinner: 'रात का खाना',
      mealWindows: {
        breakfast: '7:30 – 9:30 AM • अंतिम समय 7:00 AM',
        lunch: '12:30 – 2:30 PM • अंतिम समय 11:00 AM',
        dinner: '7:30 – 9:30 PM • अंतिम समय 4:00 PM'
      },
      optedIn: 'खाएंगे',
      skipped: 'नहीं खाएंगे',
      locked: 'लॉक है',
      tapToOptIn: 'शामिल होने के लिए दबाएं',
      tapToOptOut: 'खाएंगे • छोड़ने के लिए दबाएं',
      cutoffPassed: 'समय समाप्त',
      reportIssue: 'समस्या दर्ज करें',
      simulateQrScan: 'QR स्कैन टेस्ट करें (रूम 204)',
      qrSimHint: 'बिना कैमरे के रूम QR फ्लो टेस्ट करें',
      roomNumber: 'कमरा नंबर',
      autofilledQr: 'रूम QR से भरा गया',
      category: 'श्रेणी',
      description: 'संक्षिप्त विवरण',
      descPlaceholder: 'समस्या लिखें (जैसे: बाथरूम का नल टपक रहा है)',
      submitTicket: 'टिकट सबमिट करें',
      myTickets: 'मेरे टिकट',
      noTickets: 'अभी कोई टिकट नहीं है।',
      created: 'दर्ज समय',
      updated: 'अंतिम अपडेट',
      catPlumbing: 'नल/प्लंबिंग',
      catElectrical: 'बिजली',
      catWifi: 'वाई-फ़ाई',
      catHousekeeping: 'सफाई',
      statusOpen: 'खुला है',
      statusProgress: 'प्रगति पर',
      statusResolved: 'हल हो गया',
      rentDetails: 'किराया विवरण',
      baseRent: 'मूल किराया',
      electricityShare: 'बिजली हिस्सा',
      totalDue: 'कुल देय',
      dueDate: 'देय तिथि',
      downloadReceipt: 'रसीद डाउनलोड करें',
      receiptLockedNote: 'भुगतान बकाया है — वार्डन द्वारा भुगतान चिह्नित करने के बाद रसीद खुलेगी।',
      receiptPaidPrefix: 'भुगतान तिथि',
      kitchenHeadcount: 'रसोई की गिनती',
      bedsTotal: 'कुल 45 बेड',
      plates: 'प्लेटें',
      skippedLower: 'नहीं खाएंगे',
      finalCountLocked: 'अंतिम गिनती लॉक',
      liveUpdating: 'लाइव अपडेट हो रहा है',
      demoBypassShort: 'डेमो बायपास',
      maintenanceQueue: 'मरम्मत कतार',
      filterAll: 'सभी',
      startWork: 'काम शुरू करें',
      markResolved: 'हल चिह्नित करें',
      reopenTicket: 'फिर खोलें',
      rentTracker: 'किराया ट्रैकर',
      searchPlaceholder: 'कमरा या नाम खोजें...',
      markPaid: 'भुगतान चिह्नित करें',
      markPending: 'बकाया चिह्नित करें',
      postNotice: 'सूचना पोस्ट करें',
      noticeTitle: 'सूचना शीर्षक',
      noticeCategory: 'श्रेणी',
      noticeBody: 'सूचना संदेश',
      publishNotice: 'सूचना प्रकाशित करें',
      activeNotices: 'सक्रिय सूचनाएं',
      remove: 'हटाएं',
      qrGenerator: 'रूम QR स्टिकर',
      enterRoomQr: 'कमरा नंबर लिखें',
      qrStickerCta: 'शिकायत दर्ज करने के लिए स्कैन करें',
      printSticker: 'स्टिकर प्रिंट करें',
      testQrLink: 'QR लिंक टेस्ट करें',
      printSavePdf: 'प्रिंट / PDF सेव करें',
      close: 'बंद करें',
      receiptTitle: 'किराया रसीद',
      errRoomRequired: 'कृपया सही कमरा नंबर दर्ज करें।',
      errDescRequired: 'समस्या का संक्षिप्त विवरण लिखें।',
      errNoticeRequired: 'सूचना का शीर्षक और संदेश दोनों लिखें।'
    }
  };

  /* ISO 18004 Pure JS QR Encoder (Versions 1-12, Byte Mode, EC Level M) */
  const QR_ENCODER = (() => {
    const EXP = new Uint8Array(512);
    const LOG = new Uint8Array(256);
    let x = 1;
    for (let i = 0; i < 255; i++) {
      EXP[i] = x;
      LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (let i = 255; i < 512; i++) {
      EXP[i] = EXP[i - 255];
    }

    function gfMul(a, b) {
      if (a === 0 || b === 0) return 0;
      return EXP[LOG[a] + LOG[b]];
    }

    function rsGenPoly(deg) {
      let poly = [1];
      for (let i = 0; i < deg; i++) {
        const next = new Array(poly.length + 1).fill(0);
        const factor = EXP[i];
        for (let j = 0; j < poly.length; j++) {
          next[j] ^= poly[j];
          next[j + 1] ^= gfMul(poly[j], factor);
        }
        poly = next;
      }
      return poly;
    }

    function rsEncode(data, ecCount) {
      const gen = rsGenPoly(ecCount);
      const res = new Uint8Array(data.length + ecCount);
      res.set(data);
      for (let i = 0; i < data.length; i++) {
        const coef = res[i];
        if (coef !== 0) {
          for (let j = 0; j < gen.length; j++) {
            res[i + j] ^= gfMul(gen[j], coef);
          }
        }
      }
      return res.slice(data.length);
    }

    // [version, totalDataCW, ecPerBlock, g1Blocks, g1Data, g2Blocks, g2Data, alignPositions]
    const VERSIONS_M = [
      null,
      [1, 16, 10, 1, 16, 0, 0, []],
      [2, 28, 16, 1, 28, 0, 0, [6, 18]],
      [3, 44, 26, 1, 44, 0, 0, [6, 22]],
      [4, 64, 18, 2, 32, 0, 0, [6, 26]],
      [5, 86, 24, 2, 43, 0, 0, [6, 30]],
      [6, 108, 16, 4, 27, 0, 0, [6, 34]],
      [7, 124, 18, 4, 31, 0, 0, [6, 22, 38]],
      [8, 154, 22, 2, 38, 2, 39, [6, 24, 42]],
      [9, 182, 22, 3, 36, 2, 37, [6, 26, 46]],
      [10, 216, 26, 4, 43, 1, 44, [6, 28, 50]],
      [11, 254, 30, 1, 50, 4, 51, [6, 30, 54]],
      [12, 290, 22, 6, 36, 2, 37, [6, 32, 58]]
    ];

    function bchDigit(val) {
      let d = 0;
      while (val !== 0) {
        d++;
        val >>>= 1;
      }
      return d;
    }

    function getFormatBits(mask) {
      // EC level M = 00
      const data = mask & 7;
      let rem = data << 10;
      const gen = 0x537;
      while (bchDigit(rem) - bchDigit(gen) >= 0) {
        rem ^= gen << (bchDigit(rem) - bchDigit(gen));
      }
      return ((data << 10) | rem) ^ 0x5412;
    }

    function getVersionBits(ver) {
      let rem = ver << 12;
      const gen = 0x1f25;
      while (bchDigit(rem) - bchDigit(gen) >= 0) {
        rem ^= gen << (bchDigit(rem) - bchDigit(gen));
      }
      return (ver << 12) | rem;
    }

    function pickVersion(byteLen) {
      for (let v = 1; v < VERSIONS_M.length; v++) {
        const cap = VERSIONS_M[v][1];
        const countBits = v <= 9 ? 8 : 16;
        const neededBits = 4 + countBits + byteLen * 8;
        if (neededBits <= cap * 8) return v;
      }
      return null;
    }

    function buildCodewords(bytes, verSpec) {
      const [ver, totalDataCW, ecPerBlock, g1Blocks, g1Data, g2Blocks, g2Data] = verSpec;
      const bits = [];
      const pushBits = (val, len) => {
        for (let i = len - 1; i >= 0; i--) {
          bits.push((val >>> i) & 1);
        }
      };

      pushBits(0b0100, 4);
      pushBits(bytes.length, ver <= 9 ? 8 : 16);
      for (let i = 0; i < bytes.length; i++) {
        pushBits(bytes[i], 8);
      }

      const maxBits = totalDataCW * 8;
      const termLen = Math.min(4, maxBits - bits.length);
      for (let i = 0; i < termLen; i++) bits.push(0);
      while (bits.length % 8 !== 0) bits.push(0);

      const dataCW = [];
      for (let i = 0; i < bits.length; i += 8) {
        let byte = 0;
        for (let b = 0; b < 8; b++) byte = (byte << 1) | bits[i + b];
        dataCW.push(byte);
      }

      const pads = [0xec, 0x11];
      let padIdx = 0;
      while (dataCW.length < totalDataCW) {
        dataCW.push(pads[padIdx % 2]);
        padIdx++;
      }

      const blocks = [];
      const ecBlocks = [];
      let offset = 0;
      for (let b = 0; b < g1Blocks; b++) {
        const slice = dataCW.slice(offset, offset + g1Data);
        offset += g1Data;
        blocks.push(slice);
        ecBlocks.push(rsEncode(slice, ecPerBlock));
      }
      for (let b = 0; b < g2Blocks; b++) {
        const slice = dataCW.slice(offset, offset + g2Data);
        offset += g2Data;
        blocks.push(slice);
        ecBlocks.push(rsEncode(slice, ecPerBlock));
      }

      const finalCW = [];
      const maxDataLen = Math.max(g1Data, g2Data);
      for (let i = 0; i < maxDataLen; i++) {
        for (let b = 0; b < blocks.length; b++) {
          if (i < blocks[b].length) finalCW.push(blocks[b][i]);
        }
      }
      for (let i = 0; i < ecPerBlock; i++) {
        for (let b = 0; b < ecBlocks.length; b++) {
          finalCW.push(ecBlocks[b][i]);
        }
      }
      return finalCW;
    }

    function createMatrix(verSpec, codewords) {
      const [ver, , , , , , , alignPos] = verSpec;
      const size = ver * 4 + 17;
      const modules = Array.from({ length: size }, () => new Uint8Array(size));
      const isFunc = Array.from({ length: size }, () => new Uint8Array(size));

      const setFunc = (r, c, dark) => {
        if (r < 0 || r >= size || c < 0 || c >= size) return;
        modules[r][c] = dark ? 1 : 0;
        isFunc[r][c] = 1;
      };

      const placeFinder = (top, left) => {
        for (let dr = -1; dr <= 7; dr++) {
          for (let dc = -1; dc <= 7; dc++) {
            const r = top + dr;
            const c = left + dc;
            if (r < 0 || r >= size || c < 0 || c >= size) continue;
            const inBox = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
            const dark =
              inBox &&
              (dr === 0 ||
                dr === 6 ||
                dc === 0 ||
                dc === 6 ||
                (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4));
            setFunc(r, c, dark);
          }
        }
      };

      placeFinder(0, 0);
      placeFinder(0, size - 7);
      placeFinder(size - 7, 0);

      for (let i = 8; i < size - 8; i++) {
        setFunc(6, i, i % 2 === 0);
        setFunc(i, 6, i % 2 === 0);
      }

      setFunc(size - 8, 8, 1);

      for (let i = 0; i < alignPos.length; i++) {
        for (let j = 0; j < alignPos.length; j++) {
          const isFinderCorner =
            (i === 0 && j === 0) ||
            (i === 0 && j === alignPos.length - 1) ||
            (i === alignPos.length - 1 && j === 0);
          if (isFinderCorner) continue;
          const cr = alignPos[i];
          const cc = alignPos[j];
          for (let dr = -2; dr <= 2; dr++) {
            for (let dc = -2; dc <= 2; dc++) {
              const dark = Math.max(Math.abs(dr), Math.abs(dc)) !== 1;
              setFunc(cr + dr, cc + dc, dark);
            }
          }
        }
      }

      // Reserve format areas
      for (let i = 0; i < 9; i++) {
        if (i !== 6) {
          setFunc(8, i, 0);
          setFunc(i, 8, 0);
        }
      }
      for (let i = 0; i < 8; i++) {
        setFunc(8, size - 1 - i, 0);
        if (i < 7) setFunc(size - 1 - i, 8, 0);
      }

      if (ver >= 7) {
        const verBits = getVersionBits(ver);
        for (let i = 0; i < 18; i++) {
          const dark = ((verBits >>> i) & 1) === 1;
          const a = Math.floor(i / 3);
          const b = size - 11 + (i % 3);
          setFunc(a, b, dark);
          setFunc(b, a, dark);
        }
      }

      // Place data bits in zigzag
      let bitIdx = 0;
      const totalBits = codewords.length * 8;
      let upward = true;
      for (let col = size - 1; col > 0; col -= 2) {
        if (col === 6) col--;
        for (let step = 0; step < size; step++) {
          const r = upward ? size - 1 - step : step;
          for (let dx = 0; dx < 2; dx++) {
            const c = col - dx;
            if (!isFunc[r][c]) {
              let bit = 0;
              if (bitIdx < totalBits) {
                bit = (codewords[bitIdx >>> 3] >>> (7 - (bitIdx & 7))) & 1;
                bitIdx++;
              }
              modules[r][c] = bit;
            }
          }
        }
        upward = !upward;
      }

      const maskFn = (m, r, c) => {
        switch (m) {
          case 0: return (r + c) % 2 === 0;
          case 1: return r % 2 === 0;
          case 2: return c % 3 === 0;
          case 3: return (r + c) % 3 === 0;
          case 4: return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
          case 5: return ((r * c) % 2) + ((r * c) % 3) === 0;
          case 6: return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
          case 7: return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;
          default: return false;
        }
      };

      const applyFormat = (grid, mask) => {
        const fmt = getFormatBits(mask);
        const coords1 = [
          [8, 0], [8, 1], [8, 2], [8, 3], [8, 4], [8, 5], [8, 7], [8, 8],
          [7, 8], [5, 8], [4, 8], [3, 8], [2, 8], [1, 8], [0, 8]
        ];
        const coords2 = [
          [size - 1, 8], [size - 2, 8], [size - 3, 8], [size - 4, 8],
          [size - 5, 8], [size - 6, 8], [size - 7, 8],
          [8, size - 8], [8, size - 7], [8, size - 6], [8, size - 5],
          [8, size - 4], [8, size - 3], [8, size - 2], [8, size - 1]
        ];
        for (let i = 0; i < 15; i++) {
          const bit = (fmt >>> (14 - i)) & 1;
          grid[coords1[i][0]][coords1[i][1]] = bit;
          grid[coords2[i][0]][coords2[i][1]] = bit;
        }
      };

      const scoreGrid = (grid) => {
        let penalty = 0;
        // N1: 5+ same color in row/col
        for (let r = 0; r < size; r++) {
          let runColor = grid[r][0];
          let runLen = 1;
          for (let c = 1; c < size; c++) {
            if (grid[r][c] === runColor) {
              runLen++;
            } else {
              if (runLen >= 5) penalty += 3 + (runLen - 5);
              runColor = grid[r][c];
              runLen = 1;
            }
          }
          if (runLen >= 5) penalty += 3 + (runLen - 5);
        }
        for (let c = 0; c < size; c++) {
          let runColor = grid[0][c];
          let runLen = 1;
          for (let r = 1; r < size; r++) {
            if (grid[r][c] === runColor) {
              runLen++;
            } else {
              if (runLen >= 5) penalty += 3 + (runLen - 5);
              runColor = grid[r][c];
              runLen = 1;
            }
          }
          if (runLen >= 5) penalty += 3 + (runLen - 5);
        }
        // N2: 2x2 blocks
        for (let r = 0; r < size - 1; r++) {
          for (let c = 0; c < size - 1; c++) {
            const v = grid[r][c];
            if (v === grid[r][c + 1] && v === grid[r + 1][c] && v === grid[r + 1][c + 1]) {
              penalty += 3;
            }
          }
        }
        // N3: finder-like 1:1:3:1:1 patterns
        const checkPattern = (line) => {
          let hits = 0;
          for (let i = 0; i <= line.length - 11; i++) {
            const matchesA =
              line[i] === 1 && line[i + 1] === 0 && line[i + 2] === 1 &&
              line[i + 3] === 1 && line[i + 4] === 1 && line[i + 5] === 0 &&
              line[i + 6] === 1 && line[i + 7] === 0 && line[i + 8] === 0 &&
              line[i + 9] === 0 && line[i + 10] === 0;
            const matchesB =
              line[i] === 0 && line[i + 1] === 0 && line[i + 2] === 0 &&
              line[i + 3] === 0 && line[i + 4] === 1 && line[i + 5] === 0 &&
              line[i + 6] === 1 && line[i + 7] === 1 && line[i + 8] === 1 &&
              line[i + 9] === 0 && line[i + 10] === 1;
            if (matchesA || matchesB) hits++;
          }
          return hits * 40;
        };
        for (let r = 0; r < size; r++) penalty += checkPattern(grid[r]);
        for (let c = 0; c < size; c++) {
          const colArr = new Uint8Array(size);
          for (let r = 0; r < size; r++) colArr[r] = grid[r][c];
          penalty += checkPattern(colArr);
        }
        // N4: dark balance
        let darkCount = 0;
        for (let r = 0; r < size; r++) {
          for (let c = 0; c < size; c++) {
            if (grid[r][c] === 1) darkCount++;
          }
        }
        const pct = (darkCount * 100) / (size * size);
        const k = Math.floor(Math.abs(pct - 50) / 5);
        penalty += k * 10;
        return penalty;
      };

      let bestMask = 0;
      let bestScore = Infinity;
      let bestGrid = null;

      for (let m = 0; m < 8; m++) {
        const candidate = modules.map((row, r) =>
          row.map((val, c) => (isFunc[r][c] ? val : val ^ (maskFn(m, r, c) ? 1 : 0)))
        );
        applyFormat(candidate, m);
        const s = scoreGrid(candidate);
        if (s < bestScore) {
          bestScore = s;
          bestMask = m;
          bestGrid = candidate;
        }
      }

      void bestMask;
      return bestGrid;
    }

    function toSvg(text) {
      const encoder = new TextEncoder();
      const bytes = encoder.encode(text);
      const ver = pickVersion(bytes.length);
      if (!ver) {
        return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect width="100" height="100" fill="#fff"/><text x="50" y="54" text-anchor="middle" font-size="10" fill="#0f172a">URL too long</text></svg>`;
      }
      const verSpec = VERSIONS_M[ver];
      const cw = buildCodewords(bytes, verSpec);
      const grid = createMatrix(verSpec, cw);
      const size = grid.length;
      const quiet = 4;
      const fullSize = size + quiet * 2;
      let pathD = '';
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          if (grid[r][c] === 1) {
            pathD += `M${c + quiet},${r + quiet}h1v1h-1z`;
          }
        }
      }
      return `<svg viewBox="0 0 ${fullSize} ${fullSize}" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges" role="img" aria-label="Room QR Code"><rect width="${fullSize}" height="${fullSize}" fill="#ffffff"/><path d="${pathD}" fill="#0f172a"/></svg>`;
    }

    return { toSvg, createMatrix, buildCodewords, pickVersion, VERSIONS_M };
  })();

  /* Expose QR helper cleanly for automated sanity checks if needed */
  window.__StaySyncQR = QR_ENCODER;

  function createSeedState() {
    const now = Date.now();
    const hourMs = 3600 * 1000;
    const dayMs = 24 * hourMs;

    const roomLayout = [
      ['101', 2, 9500], ['102', 2, 9500], ['103', 2, 9500], ['104', 3, 7500], ['105', 3, 7500], ['106', 2, 9500],
      ['201', 2, 9800], ['202', 2, 9800], ['203', 3, 7800], ['204', 2, 9800], ['205', 3, 7800], ['206', 2, 9800], ['207', 1, 14000],
      ['301', 2, 9800], ['302', 3, 7800], ['303', 2, 9800], ['304', 3, 7800], ['305', 3, 7800], ['306', 3, 7800]
    ];

    const names = [
      'Arjun Nair', 'Rohan Kulkarni', 'Karthik Shetty', 'Siddharth Rao', 'Vikram Joshi',
      'Pranav Deshmukh', 'Aditya Verma', 'Nikhil Gowda', 'Rahul Menon', 'Harshavardhan B',
      'Deepak Sharma', 'Varun Hegde', 'Suresh Babu', 'Manoj Tiwari', 'Kiran Patil',
      'Abhishek Iyer', 'Shubham Gupta', 'Tejas Kamath', 'Rakesh Reddy', 'Anirudh Bhat',
      'Gaurav Mishra', 'Pavan Kumar', 'Naveen Raj', 'Chetan Nayak', 'Akash Choudhary',
      'Vivek Prabhu', 'Darshan Acharya', 'Sandeep Pillai', 'Tarun Kapoor', 'Mayank Saxena',
      'Ashwin Murthy', 'Yashwant Rao', 'Mohit Agarwal', 'Prashant Shenoy', 'Uday Kiran',
      'Nitin Bansal', 'Kushal Jain', 'Vinay Krishnan', 'Harish Gowda', 'Omkar Kale',
      'Sameer Shaikh', 'Rishabh Malhotra', 'Sagar More', 'Aakash Menon', 'Devendra Joshi'
    ];

    const bedLetters = ['A', 'B', 'C'];
    const residents = [];
    let idx = 0;

    // Desired exact totals across 45 beds:
    // Today: Breakfast 41 (Arjun + 40), Lunch 34 (Arjun false + 34), Dinner 38 (Arjun + 37)
    // Tomorrow: Breakfast 39 (Arjun + 38), Lunch 36 (Arjun + 35), Dinner 42 (Arjun + 41)
    const todayB = new Set([0]);
    const todayL = new Set();
    const todayD = new Set([0]);
    const tomB = new Set([0]);
    const tomL = new Set([0]);
    const tomD = new Set([0]);

    for (let i = 1; i < TOTAL_BEDS; i++) {
      if (todayB.size < 41) todayB.add(i);
      if (todayL.size < 34) todayL.add(i);
      if (todayD.size < 38) todayD.add(i);
      if (tomB.size < 39) tomB.add(i);
      if (tomL.size < 36) tomL.add(i);
      if (tomD.size < 42) tomD.add(i);
    }

    const pendingIndices = new Set([2, 5, 7, 10, 12, 16, 19, 22, 25, 29, 32, 36, 40, 43]);

    for (const [room, beds, baseRent] of roomLayout) {
      for (let b = 0; b < beds; b++) {
        const i = idx;
        const isDemo = i === 0;
        const elec = 700 + ((i % 5) * 75);
        const isPending = pendingIndices.has(i);
        residents.push({
          id: `res-${i + 1}`,
          name: names[i],
          room,
          bed: bedLetters[b],
          baseRent: isDemo ? 9500 : baseRent,
          electricityShare: isDemo ? 850 : elec,
          rentStatus: isPending ? 'pending' : 'paid',
          paidDate: isPending ? null : (isDemo ? '4 Dec 2026' : `${1 + (i % 5)} Dec 2026`),
          paymentRef: isPending ? null : `UPI-6348${19200 + i}`,
          receiptNo: isPending ? null : `SS-2026-${1201 + i}`,
          meals: {
            today: {
              breakfast: todayB.has(i),
              lunch: todayL.has(i),
              dinner: todayD.has(i)
            },
            tomorrow: {
              breakfast: tomB.has(i),
              lunch: tomL.has(i),
              dinner: tomD.has(i)
            }
          }
        });
        idx++;
      }
    }

    const tickets = [
      {
        id: 'TS-106',
        residentId: 'res-1',
        residentName: 'Arjun Nair',
        room: '101',
        category: 'Plumbing',
        description: 'Washbasin tap dripping continuously after closing.',
        status: 'Open',
        createdAt: now - 2 * hourMs,
        updatedAt: now - 2 * hourMs
      },
      {
        id: 'TS-105',
        residentId: 'res-10',
        residentName: 'Harshavardhan B',
        room: '204',
        category: 'Electrical',
        description: 'Study desk socket sparking lightly when charger is plugged in.',
        status: 'Open',
        createdAt: now - 4 * hourMs,
        updatedAt: now - 4 * hourMs
      },
      {
        id: 'TS-104',
        residentId: 'res-1',
        residentName: 'Arjun Nair',
        room: '101',
        category: 'Wi-Fi',
        description: 'Router signal drops on 5GHz band near the window desk.',
        status: 'In Progress',
        createdAt: now - 16 * hourMs,
        updatedAt: now - 3 * hourMs
      },
      {
        id: 'TS-103',
        residentId: 'res-6',
        residentName: 'Pranav Deshmukh',
        room: '202',
        category: 'Housekeeping',
        description: 'Corridor dustbin replacement and balcony floor scrub needed.',
        status: 'In Progress',
        createdAt: now - 22 * hourMs,
        updatedAt: now - 5 * hourMs
      },
      {
        id: 'TS-102',
        residentId: 'res-1',
        residentName: 'Arjun Nair',
        room: '101',
        category: 'Electrical',
        description: 'Flickering LED tube light above Bed A.',
        status: 'Resolved',
        createdAt: now - 2 * dayMs,
        updatedAt: now - 1 * dayMs
      },
      {
        id: 'TS-101',
        residentId: 'res-38',
        residentName: 'Vinay Krishnan',
        room: '305',
        category: 'Plumbing',
        description: 'Bathroom exhaust fan loose cover tightened.',
        status: 'Resolved',
        createdAt: now - 3 * dayMs,
        updatedAt: now - 2 * dayMs
      }
    ];

    const notices = [
      {
        id: 'not-1',
        title: 'Overhead Water Tank Cleaning',
        category: 'Maintenance',
        body: 'Water supply will be paused tomorrow between 10:30 AM and 1:00 PM for monthly tank sanitization.',
        createdAt: now - 2 * hourMs
      },
      {
        id: 'not-2',
        title: 'Sunday Special Lunch Menu',
        category: 'Meals',
        body: 'Paneer Butter Masala, Jeera Rice, Dal Tadka, Chapati, and Gulab Jamun from 12:30 PM to 2:30 PM.',
        createdAt: now - 15 * hourMs
      },
      {
        id: 'not-3',
        title: 'Monthly Rent Due Reminder',
        category: 'Rent',
        body: 'December rent was due on the 5th. Pending residents please share your UPI reference with the Warden.',
        createdAt: now - 3 * dayMs
      },
      {
        id: 'not-4',
        title: 'Visitor & Main Gate Timing',
        category: 'Rules',
        body: 'Day guests are allowed in the common dining area until 8:30 PM. Main gate locks at 11:00 PM.',
        createdAt: now - 5 * dayMs
      }
    ];

    return {
      role: 'resident',
      lang: 'en',
      residentTab: 'home',
      wardenTab: 'queue',
      mealDay: 'today',
      cookDay: 'today',
      demoBypassCutoff: false,
      currentResidentId: 'res-1',
      ticketFilter: 'All',
      rentFilter: 'All',
      rentSearch: '',
      qrGeneratorRoom: '204',
      maintenanceForm: {
        room: '101',
        category: 'Plumbing',
        description: '',
        qrAutofilled: false
      },
      residents,
      tickets,
      notices,
      nextTicketSeq: 107
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createSeedState();
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.residents) || parsed.residents.length !== TOTAL_BEDS) {
        return createSeedState();
      }
      const fallback = createSeedState();
      return {
        ...fallback,
        ...parsed,
        maintenanceForm: {
          ...fallback.maintenanceForm,
          ...(parsed.maintenanceForm || {})
        }
      };
    } catch {
      return createSeedState();
    }
  }

  let state = loadState();
  let toastTimer = null;
  let settingsOpen = false;
  let receiptModalOpen = false;

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* Ignore quota/private mode errors */
    }
  }

  function t(key) {
    const dict = I18N[state.lang] || I18N.en;
    return dict[key] !== undefined ? dict[key] : (I18N.en[key] ?? key);
  }

  function escapeHTML(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatCurrency(num) {
    return '₹' + Number(num).toLocaleString('en-IN');
  }

  function formatDateTime(ts) {
    const d = new Date(ts);
    return d.toLocaleString('en-IN', {
      day: 'numeric',
      month: 'short',
      hour: 'numeric',
      minute: '2-digit'
    });
  }

  function getBillingPeriod() {
    const now = new Date();
    const monthYear = now.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
    const shortMonth = now.toLocaleDateString('en-IN', { month: 'short', year: 'numeric' });
    return {
      monthYear,
      dueDate: `5 ${shortMonth}`
    };
  }

  function getNowMinutes() {
    const now = new Date();
    return now.getHours() * 60 + now.getMinutes();
  }

  function formatLocalTime() {
    return new Date().toLocaleTimeString('en-IN', {
      hour: 'numeric',
      minute: '2-digit'
    });
  }

  function isCutoffPassed(day, meal) {
    if (day === 'tomorrow') return false;
    return getNowMinutes() >= CUTOFFS[meal];
  }

  function isMealLocked(day, meal) {
    return isCutoffPassed(day, meal) && !state.demoBypassCutoff;
  }

  function getCurrentResident() {
    return state.residents.find((r) => r.id === state.currentResidentId) || state.residents[0];
  }

  function getMealCounts(day) {
    const counts = { breakfast: 0, lunch: 0, dinner: 0 };
    for (const r of state.residents) {
      if (r.meals[day].breakfast) counts.breakfast++;
      if (r.meals[day].lunch) counts.lunch++;
      if (r.meals[day].dinner) counts.dinner++;
    }
    return counts;
  }

  function getResidentTickets(resident) {
    return state.tickets
      .filter((tk) => tk.residentId === resident.id || tk.room === resident.room)
      .sort((a, b) => b.createdAt - a.createdAt);
  }

  function buildQrTargetUrl(room) {
    const cleanRoom = (room || '204').trim() || '204';
    try {
      const url = new URL(window.location.href);
      url.search = `?room=${encodeURIComponent(cleanRoom)}&tab=maintenance`;
      url.hash = '';
      return url.toString();
    } catch {
      return `?room=${encodeURIComponent(cleanRoom)}&tab=maintenance`;
    }
  }

  function syncUrlParams(room, tab) {
    try {
      const url = new URL(window.location.href);
      if (room && tab) {
        url.search = `?room=${encodeURIComponent(room)}&tab=${encodeURIComponent(tab)}`;
      } else {
        url.search = '';
      }
      window.history.replaceState({}, '', url.toString());
    } catch {
      /* Ignore file:// origin restrictions */
    }
  }

  function applyQueryParamsOnLoad() {
    try {
      const params = new URLSearchParams(window.location.search);
      const roomParam = params.get('room');
      const tabParam = params.get('tab');
      if (roomParam || tabParam === 'maintenance') {
        state.role = 'resident';
        state.residentTab = 'maintenance';
        if (roomParam && roomParam.trim()) {
          state.maintenanceForm.room = roomParam.trim().slice(0, 10);
          state.maintenanceForm.qrAutofilled = true;
        }
        saveState();
      }
    } catch {
      /* Ignore malformed query strings */
    }
  }

  function showToast(msg) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.remove('hidden');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.add('hidden');
    }, 2800);
  }

  function statusBadgeClass(status) {
    if (status === 'Open') return 'badge-open';
    if (status === 'In Progress') return 'badge-progress';
    return 'badge-resolved';
  }

  function translateStatus(status) {
    if (status === 'Open') return t('statusOpen');
    if (status === 'In Progress') return t('statusProgress');
    return t('statusResolved');
  }

  function translateCategory(cat) {
    if (cat === 'Plumbing') return t('catPlumbing');
    if (cat === 'Electrical') return t('catElectrical');
    if (cat === 'Wi-Fi') return t('catWifi');
    return t('catHousekeeping');
  }

  function navIcon(name) {
    switch (name) {
      case 'home':
        return `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1V9.5z"/></svg>`;
      case 'meals':
        return `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>`;
      case 'maintenance':
      case 'queue':
        return `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`;
      case 'rent':
        return `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>`;
      case 'notices':
        return `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>`;
      case 'qr':
        return `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3z"/><path d="M17 17h4v4h-4z"/><path d="M14 20h1"/><path d="M20 14v1"/></svg>`;
      default:
        return '';
    }
  }

  function renderHeader() {
    document.getElementById('pg-subtitle').textContent = t('pgSubtitle');
    document.getElementById('settings-bypass-label').textContent = t('demoBypassLabel');
    document.getElementById('settings-bypass-desc').textContent = t('demoBypassDesc');
    document.getElementById('header-reset-btn').textContent = t('resetDemo');
    document.getElementById('footer-reset-btn').textContent = t('resetDemo');

    const res = getCurrentResident();
    document.getElementById('settings-resident-meta').textContent =
      `${t('demoResidentPrefix')}: ${res.name} • ${t('roomWord')} ${res.room}-${res.bed}`;

    const bypassBtn = document.getElementById('header-bypass-toggle');
    bypassBtn.setAttribute('aria-checked', String(state.demoBypassCutoff));
    document.getElementById('settings-active-dot').classList.toggle('hidden', !state.demoBypassCutoff);

    const settingsPanel = document.getElementById('settings-panel');
    const settingsBtn = document.getElementById('settings-toggle-btn');
    settingsPanel.classList.toggle('hidden', !settingsOpen);
    settingsBtn.setAttribute('aria-expanded', String(settingsOpen));

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const active = btn.dataset.lang === state.lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    const roleLabels = {
      resident: t('roleResident'),
      cook: t('roleCook'),
      warden: t('roleWarden')
    };

    document.querySelectorAll('.role-btn').forEach((btn) => {
      const r = btn.dataset.role;
      btn.textContent = roleLabels[r];
      const active = r === state.role;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
  }

  function renderBottomNav() {
    const nav = document.getElementById('bottom-nav');
    const shell = document.getElementById('app-shell');

    if (state.role === 'cook') {
      nav.classList.add('hidden');
      shell.classList.remove('has-bottom-nav');
      shell.classList.add('no-bottom-nav');
      return;
    }

    nav.classList.remove('hidden');
    shell.classList.add('has-bottom-nav');
    shell.classList.remove('no-bottom-nav');

    if (state.role === 'resident') {
      const res = getCurrentResident();
      const activeCount = getResidentTickets(res).filter((tk) => tk.status !== 'Resolved').length;
      const items = [
        { id: 'home', label: t('navHome'), icon: 'home', badge: 0 },
        { id: 'meals', label: t('navMeals'), icon: 'meals', badge: 0 },
        { id: 'maintenance', label: t('navRepairs'), icon: 'maintenance', badge: activeCount },
        { id: 'rent', label: t('navRent'), icon: 'rent', badge: 0 }
      ];
      nav.innerHTML = items
        .map((it) => {
          const active = state.residentTab === it.id;
          return `
            <button type="button" class="nav-item ${active ? 'active' : ''}" data-nav="resident:${it.id}" aria-current="${active ? 'page' : 'false'}">
              ${navIcon(it.icon)}
              <span>${escapeHTML(it.label)}</span>
              ${it.badge > 0 ? `<span class="nav-badge tabular">${it.badge}</span>` : ''}
            </button>
          `;
        })
        .join('');
    } else {
      const openCount = state.tickets.filter((tk) => tk.status !== 'Resolved').length;
      const pendingRent = state.residents.filter((r) => r.rentStatus === 'pending').length;
      const items = [
        { id: 'queue', label: t('navQueue'), icon: 'queue', badge: openCount },
        { id: 'rent', label: t('navRent'), icon: 'rent', badge: pendingRent },
        { id: 'notices', label: t('navNotices'), icon: 'notices', badge: 0 },
        { id: 'qr', label: t('navQr'), icon: 'qr', badge: 0 }
      ];
      nav.innerHTML = items
        .map((it) => {
          const active = state.wardenTab === it.id;
          return `
            <button type="button" class="nav-item ${active ? 'active' : ''}" data-nav="warden:${it.id}" aria-current="${active ? 'page' : 'false'}">
              ${navIcon(it.icon)}
              <span>${escapeHTML(it.label)}</span>
              ${it.badge > 0 ? `<span class="nav-badge tabular">${it.badge}</span>` : ''}
            </button>
          `;
        })
        .join('');
    }
  }

  function renderResidentStrip(res) {
    return `
      <div class="resident-strip">
        <span class="resident-strip-name">${escapeHTML(res.name)}</span>
        <span class="resident-strip-room tabular">${escapeHTML(t('roomWord'))} ${escapeHTML(res.room)} • ${escapeHTML(t('bedWord'))} ${escapeHTML(res.bed)}</span>
      </div>
    `;
  }

  function renderResidentHome(res) {
    const m = res.meals.today;
    const optedCount = [m.breakfast, m.lunch, m.dinner].filter(Boolean).length;
    const mealTags = [
      `${t('breakfast')}: ${m.breakfast ? '✓' : '✕'}`,
      `${t('lunch')}: ${m.lunch ? '✓' : '✕'}`,
      `${t('dinner')}: ${m.dinner ? '✓' : '✕'}`
    ].join(' • ');

    const myTickets = getResidentTickets(res);
    const activeTickets = myTickets.filter((tk) => tk.status !== 'Resolved').length;
    const totalRent = res.baseRent + res.electricityShare;
    const isPaid = res.rentStatus === 'paid';
    const { monthYear } = getBillingPeriod();

    const noticesHtml =
      state.notices.length === 0
        ? `<p class="section-sub">${escapeHTML(t('noNotices'))}</p>`
        : state.notices
            .map(
              (n) => `
          <article class="notice-item">
            <div class="notice-top">
              <h3 class="notice-title">${escapeHTML(n.title)}</h3>
              <span class="notice-tag">${escapeHTML(n.category)}</span>
            </div>
            <p class="notice-body">${escapeHTML(n.body)}</p>
            <div class="notice-time">${escapeHTML(formatDateTime(n.createdAt))}</div>
          </article>
        `
            )
            .join('');

    return `
      ${renderResidentStrip(res)}

      <section class="summary-grid" aria-label="Quick Status">
        <button type="button" class="summary-card" data-jump-tab="meals">
          <div class="summary-left">
            <span class="summary-label">${escapeHTML(t('todaysMeals'))}</span>
            <span class="summary-value tabular">${optedCount} / 3 ${escapeHTML(t('optedInCountSuffix'))}</span>
            <span class="summary-meta">${escapeHTML(mealTags)}</span>
          </div>
          <div class="summary-right">
            <span class="chevron" aria-hidden="true">›</span>
          </div>
        </button>

        <button type="button" class="summary-card" data-jump-tab="maintenance">
          <div class="summary-left">
            <span class="summary-label">${escapeHTML(t('activeTickets'))}</span>
            <span class="summary-value tabular">${activeTickets} ${escapeHTML(t('activeCountSuffix'))}</span>
            <span class="summary-meta">${activeTickets === 0 ? escapeHTML(t('allResolved')) : `${myTickets.length} total`}</span>
          </div>
          <div class="summary-right">
            <span class="badge ${activeTickets > 0 ? 'badge-open' : 'badge-resolved'} tabular">${activeTickets}</span>
            <span class="chevron" aria-hidden="true">›</span>
          </div>
        </button>

        <button type="button" class="summary-card" data-jump-tab="rent">
          <div class="summary-left">
            <span class="summary-label">${escapeHTML(t('monthRent'))}</span>
            <span class="summary-value tabular">${formatCurrency(totalRent)}</span>
            <span class="summary-meta">${escapeHTML(monthYear)}</span>
          </div>
          <div class="summary-right">
            <span class="badge ${isPaid ? 'badge-paid' : 'badge-pending'}">${escapeHTML(isPaid ? t('paid') : t('pending'))}</span>
            <span class="chevron" aria-hidden="true">›</span>
          </div>
        </button>
      </section>

      <section class="card">
        <div class="section-header">
          <h2 class="section-title">${escapeHTML(t('pinnedNotices'))}</h2>
          <span class="section-sub tabular">${state.notices.length}</span>
        </div>
        <div class="notice-list">
          ${noticesHtml}
        </div>
      </section>
    `;
  }

  function renderResidentMeals(res) {
    const day = state.mealDay;
    const meals = ['breakfast', 'lunch', 'dinner'];
    const windows = t('mealWindows');
    const counts = getMealCounts(day);

    const cardsHtml = meals
      .map((meal) => {
        const opted = res.meals[day][meal];
        const passed = isCutoffPassed(day, meal);
        const locked = isMealLocked(day, meal);

        let statusBadge = '';
        if (locked) {
          statusBadge = `<span class="badge badge-locked">${escapeHTML(t('locked'))}</span>`;
        } else if (opted) {
          statusBadge = `<span class="badge badge-live">${escapeHTML(t('optedIn'))}</span>`;
        } else {
          statusBadge = `<span class="badge badge-neutral">${escapeHTML(t('skipped'))}</span>`;
        }

        const btnText = locked
          ? t('cutoffPassed')
          : opted
          ? t('tapToOptOut')
          : t('tapToOptIn');

        return `
          <div class="meal-card ${opted ? 'opted-in' : ''} ${locked ? 'locked' : ''}">
            <div class="meal-info">
              <div class="meal-title-row">
                <span class="meal-name">${escapeHTML(t(meal))}</span>
                ${statusBadge}
              </div>
              <span class="meal-window">${escapeHTML(windows[meal])}</span>
              <span class="section-sub tabular">${counts[meal]} / ${TOTAL_BEDS} ${escapeHTML(t('plates'))}</span>
            </div>
            <div class="meal-actions">
              <button
                type="button"
                class="meal-toggle-btn ${opted ? 'is-in' : 'is-out'}"
                data-toggle-meal="${meal}"
                aria-pressed="${opted}"
                ${locked ? 'disabled' : ''}
              >
                ${escapeHTML(btnText)}
              </button>
              ${passed && state.demoBypassCutoff ? `<span class="badge badge-qr">${escapeHTML(t('demoBypassShort'))}</span>` : ''}
            </div>
          </div>
        `;
      })
      .join('');

    return `
      ${renderResidentStrip(res)}

      <div class="segmented-two" role="group" aria-label="Select Meal Day">
        <button type="button" class="seg-btn ${day === 'today' ? 'active' : ''}" data-meal-day="today">${escapeHTML(t('today'))}</button>
        <button type="button" class="seg-btn ${day === 'tomorrow' ? 'active' : ''}" data-meal-day="tomorrow">${escapeHTML(t('tomorrow'))}</button>
      </div>

      <section class="cutoff-banner ${state.demoBypassCutoff ? 'bypass-active' : ''}">
        <div>
          <p class="cutoff-text">${escapeHTML(t('cutoffBanner'))}</p>
          <div class="cutoff-clock tabular">${escapeHTML(t('localTimePrefix'))}: ${escapeHTML(formatLocalTime())}</div>
        </div>
        <div class="cutoff-bypass-row">
          <label for="meals-bypass-toggle" class="cutoff-bypass-label">${escapeHTML(t('demoBypassLabel'))}</label>
          <button
            type="button"
            id="meals-bypass-toggle"
            class="switch-btn"
            role="switch"
            aria-checked="${state.demoBypassCutoff}"
            data-action="toggle-bypass"
          >
            <span class="switch-thumb"></span>
          </button>
        </div>
      </section>

      <div class="meal-stack">
        ${cardsHtml}
      </div>
    `;
  }

  function renderResidentMaintenance(res) {
    const form = state.maintenanceForm;
    const categories = ['Plumbing', 'Electrical', 'Wi-Fi', 'Housekeeping'];
    const myTickets = getResidentTickets(res);

    const catPills = categories
      .map((cat) => {
        const active = form.category === cat;
        return `
          <button type="button" class="pill-btn ${active ? 'active' : ''}" data-ticket-cat="${cat}" aria-pressed="${active}">
            ${escapeHTML(translateCategory(cat))}
          </button>
        `;
      })
      .join('');

    const ticketsHtml =
      myTickets.length === 0
        ? `<p class="section-sub">${escapeHTML(t('noTickets'))}</p>`
        : myTickets
            .map(
              (tk) => `
          <article class="ticket-card">
            <div class="ticket-top">
              <div class="ticket-meta-tags">
                <span class="room-chip tabular">${escapeHTML(t('roomWord'))} ${escapeHTML(tk.room)}</span>
                <span class="cat-chip">${escapeHTML(translateCategory(tk.category))}</span>
                <span class="section-sub tabular">#${escapeHTML(tk.id)}</span>
              </div>
              <span class="badge ${statusBadgeClass(tk.status)}">${escapeHTML(translateStatus(tk.status))}</span>
            </div>
            <p class="ticket-desc">${escapeHTML(tk.description)}</p>
            <div class="ticket-timestamps tabular">
              <span>${escapeHTML(t('created'))}: ${escapeHTML(formatDateTime(tk.createdAt))}</span>
              <span>${escapeHTML(t('updated'))}: ${escapeHTML(formatDateTime(tk.updatedAt))}</span>
            </div>
          </article>
        `
            )
            .join('');

    return `
      <section class="card">
        <div class="section-header">
          <h2 class="section-title">${escapeHTML(t('reportIssue'))}</h2>
        </div>

        <div class="qr-sim-row">
          <span class="qr-sim-hint">${escapeHTML(t('qrSimHint'))}</span>
          <button type="button" id="simulate-qr-btn" class="btn-secondary-sm">
            ${navIcon('qr')}
            <span>${escapeHTML(t('simulateQrScan'))}</span>
          </button>
        </div>

        <form id="ticket-form" novalidate>
          <div class="form-group">
            <div class="form-label-row">
              <label for="ticket-room-input" class="form-label">${escapeHTML(t('roomNumber'))}</label>
              ${form.qrAutofilled ? `<span class="badge badge-qr">${escapeHTML(t('autofilledQr'))}</span>` : ''}
            </div>
            <input
              id="ticket-room-input"
              type="text"
              inputmode="numeric"
              maxlength="10"
              class="input-control tabular ${form.qrAutofilled ? 'qr-autofill-active' : ''}"
              value="${escapeHTML(form.room)}"
              placeholder="e.g. 204"
            />
          </div>

          <div class="form-group">
            <span class="form-label">${escapeHTML(t('category'))}</span>
            <div class="pill-grid">${catPills}</div>
          </div>

          <div class="form-group">
            <label for="ticket-desc-input" class="form-label">${escapeHTML(t('description'))}</label>
            <textarea
              id="ticket-desc-input"
              class="input-control"
              maxlength="240"
              placeholder="${escapeHTML(t('descPlaceholder'))}"
            >${escapeHTML(form.description)}</textarea>
          </div>

          <p id="ticket-form-error" class="form-error hidden"></p>

          <button type="submit" class="btn-primary btn-full">${escapeHTML(t('submitTicket'))}</button>
        </form>
      </section>

      <section class="card">
        <div class="section-header">
          <h2 class="section-title">${escapeHTML(t('myTickets'))}</h2>
          <span class="section-sub tabular">${myTickets.length}</span>
        </div>
        <div class="ticket-list">
          ${ticketsHtml}
        </div>
      </section>
    `;
  }

  function renderResidentRent(res) {
    const total = res.baseRent + res.electricityShare;
    const isPaid = res.rentStatus === 'paid';
    const { monthYear, dueDate } = getBillingPeriod();

    return `
      ${renderResidentStrip(res)}

      <section class="card">
        <div class="section-header">
          <div>
            <h2 class="section-title">${escapeHTML(t('rentDetails'))}</h2>
            <span class="section-sub">${escapeHTML(monthYear)}</span>
          </div>
          <span class="badge ${isPaid ? 'badge-paid' : 'badge-pending'}">${escapeHTML(isPaid ? t('paid') : t('pending'))}</span>
        </div>

        <div class="rent-breakdown tabular">
          <div class="rent-row">
            <span>${escapeHTML(t('baseRent'))}</span>
            <strong>${formatCurrency(res.baseRent)}</strong>
          </div>
          <div class="rent-row">
            <span>${escapeHTML(t('electricityShare'))}</span>
            <strong>${formatCurrency(res.electricityShare)}</strong>
          </div>
          <div class="rent-row">
            <span>${escapeHTML(t('dueDate'))}</span>
            <strong>${escapeHTML(dueDate)}</strong>
          </div>
          <div class="rent-row total">
            <span>${escapeHTML(t('totalDue'))}</span>
            <span>${formatCurrency(total)}</span>
          </div>
        </div>

        <button
          type="button"
          id="download-receipt-btn"
          class="btn-primary btn-full"
          ${isPaid ? '' : 'disabled aria-disabled="true"'}
        >
          ${escapeHTML(t('downloadReceipt'))}
        </button>

        ${
          isPaid
            ? `<p class="rent-paid-note tabular">${escapeHTML(t('receiptPaidPrefix'))}: ${escapeHTML(res.paidDate || '4 Dec 2026')} • ${escapeHTML(res.paymentRef || 'UPI')}</p>`
            : `<p class="rent-locked-note">${escapeHTML(t('receiptLockedNote'))}</p>`
        }
      </section>
    `;
  }

  function renderCookView() {
    const day = state.cookDay;
    const counts = getMealCounts(day);
    const meals = ['breakfast', 'lunch', 'dinner'];

    const cardsHtml = meals
      .map((meal) => {
        const plates = counts[meal];
        const skipped = TOTAL_BEDS - plates;
        const locked = isMealLocked(day, meal);
        const passed = isCutoffPassed(day, meal);

        return `
          <article class="cook-card">
            <div class="cook-card-top">
              <span class="cook-meal-label">${escapeHTML(t(meal))}</span>
              ${
                locked
                  ? `<span class="badge badge-locked">🔒 ${escapeHTML(t('finalCountLocked'))}</span>`
                  : `<span class="badge badge-live"><span class="live-dot"></span>${escapeHTML(t('liveUpdating'))}${passed && state.demoBypassCutoff ? ` (${escapeHTML(t('demoBypassShort'))})` : ''}</span>`
              }
            </div>
            <div class="cook-count-row">
              <div class="cook-count-main">
                <span class="cook-count-number tabular">${plates}</span>
                <span class="cook-count-unit">${escapeHTML(t('plates'))}</span>
              </div>
              <span class="cook-skipped tabular">${skipped} ${escapeHTML(t('skippedLower'))}</span>
            </div>
          </article>
        `;
      })
      .join('');

    return `
      <section class="card cook-header-card">
        <div>
          <h1 class="cook-title">${escapeHTML(t('kitchenHeadcount'))}</h1>
          <span class="section-sub tabular">${escapeHTML(t('bedsTotal'))}</span>
        </div>
        <span class="badge badge-neutral tabular">${escapeHTML(formatLocalTime())}</span>
      </section>

      <div class="segmented-two" role="group" aria-label="Select Kitchen Day">
        <button type="button" class="seg-btn ${day === 'today' ? 'active' : ''}" data-cook-day="today">${escapeHTML(t('today'))}</button>
        <button type="button" class="seg-btn ${day === 'tomorrow' ? 'active' : ''}" data-cook-day="tomorrow">${escapeHTML(t('tomorrow'))}</button>
      </div>

      <section class="cook-cards" aria-label="Meal Plate Counts">
        ${cardsHtml}
      </section>
    `;
  }

  function renderWardenStatsBar() {
    const openOrProg = state.tickets.filter((tk) => tk.status !== 'Resolved').length;
    const paidCount = state.residents.filter((r) => r.rentStatus === 'paid').length;
    const pendingCount = TOTAL_BEDS - paidCount;

    return `
      <section class="warden-stats-bar tabular" aria-label="Operations Summary">
        <div class="warden-stat">
          <div class="warden-stat-val">${openOrProg}</div>
          <div class="warden-stat-lbl">${escapeHTML(t('activeTickets'))}</div>
        </div>
        <div class="warden-stat">
          <div class="warden-stat-val">${paidCount}/${TOTAL_BEDS}</div>
          <div class="warden-stat-lbl">${escapeHTML(t('paid'))}</div>
        </div>
        <div class="warden-stat">
          <div class="warden-stat-val">${pendingCount}</div>
          <div class="warden-stat-lbl">${escapeHTML(t('pending'))}</div>
        </div>
      </section>
    `;
  }

  function renderWardenQueue() {
    const filters = ['All', 'Open', 'In Progress', 'Resolved'];
    const filterCounts = {
      All: state.tickets.length,
      Open: state.tickets.filter((tk) => tk.status === 'Open').length,
      'In Progress': state.tickets.filter((tk) => tk.status === 'In Progress').length,
      Resolved: state.tickets.filter((tk) => tk.status === 'Resolved').length
    };

    const filterLabel = (f) => {
      if (f === 'All') return t('filterAll');
      return translateStatus(f);
    };

    const filterPills = filters
      .map(
        (f) => `
      <button type="button" class="filter-pill ${state.ticketFilter === f ? 'active' : ''}" data-ticket-filter="${f}">
        ${escapeHTML(filterLabel(f))} (${filterCounts[f]})
      </button>
    `
      )
      .join('');

    const visibleTickets = state.tickets
      .filter((tk) => state.ticketFilter === 'All' || tk.status === state.ticketFilter)
      .sort((a, b) => b.createdAt - a.createdAt);

    const listHtml =
      visibleTickets.length === 0
        ? `<p class="section-sub">${escapeHTML(t('noTickets'))}</p>`
        : visibleTickets
            .map((tk) => {
              let actionButtons = '';
              if (tk.status === 'Open') {
                actionButtons = `
                  <button type="button" class="btn-primary flex-1" data-ticket-advance="${tk.id}" data-next-status="In Progress">${escapeHTML(t('startWork'))}</button>
                  <button type="button" class="btn-secondary-sm" data-ticket-advance="${tk.id}" data-next-status="Resolved">${escapeHTML(t('markResolved'))}</button>
                `;
              } else if (tk.status === 'In Progress') {
                actionButtons = `
                  <button type="button" class="btn-primary flex-1" data-ticket-advance="${tk.id}" data-next-status="Resolved">${escapeHTML(t('markResolved'))}</button>
                `;
              } else {
                actionButtons = `
                  <button type="button" class="btn-secondary-sm" data-ticket-advance="${tk.id}" data-next-status="Open">${escapeHTML(t('reopenTicket'))}</button>
                `;
              }

              return `
                <article class="ticket-card">
                  <div class="ticket-top">
                    <div class="ticket-meta-tags">
                      <span class="room-chip tabular">${escapeHTML(t('roomWord'))} ${escapeHTML(tk.room)}</span>
                      <span class="cat-chip">${escapeHTML(translateCategory(tk.category))}</span>
                      <span class="section-sub">${escapeHTML(tk.residentName)}</span>
                    </div>
                    <span class="badge ${statusBadgeClass(tk.status)}">${escapeHTML(translateStatus(tk.status))}</span>
                  </div>
                  <p class="ticket-desc">${escapeHTML(tk.description)}</p>
                  <div class="ticket-timestamps tabular">
                    <span>#${escapeHTML(tk.id)} • ${escapeHTML(t('created'))}: ${escapeHTML(formatDateTime(tk.createdAt))}</span>
                    <span>${escapeHTML(t('updated'))}: ${escapeHTML(formatDateTime(tk.updatedAt))}</span>
                  </div>
                  <div class="ticket-actions">${actionButtons}</div>
                </article>
              `;
            })
            .join('');

    return `
      ${renderWardenStatsBar()}

      <section class="card">
        <div class="section-header">
          <h2 class="section-title">${escapeHTML(t('maintenanceQueue'))}</h2>
        </div>
        <div class="filter-row mb-12">${filterPills}</div>
        <div class="ticket-list">${listHtml}</div>
      </section>
    `;
  }

  function renderRentRowsMarkup() {
    const query = (state.rentSearch || '').trim().toLowerCase();
    const list = state.residents.filter((r) => {
      if (state.rentFilter === 'pending' && r.rentStatus !== 'pending') return false;
      if (state.rentFilter === 'paid' && r.rentStatus !== 'paid') return false;
      if (query) {
        const matchesRoom = r.room.toLowerCase().includes(query);
        const matchesName = r.name.toLowerCase().includes(query);
        if (!matchesRoom && !matchesName) return false;
      }
      return true;
    });

    if (list.length === 0) {
      return `<p class="section-sub">No matching residents.</p>`;
    }

    return list
      .map((r) => {
        const isPaid = r.rentStatus === 'paid';
        const isDemo = r.id === state.currentResidentId;
        const total = r.baseRent + r.electricityShare;
        return `
          <div class="rent-tracker-row ${isDemo ? 'is-demo-resident' : ''}">
            <div class="tracker-info">
              <div class="tracker-name-row">
                <span class="tracker-name">${escapeHTML(r.name)}</span>
                ${isDemo ? `<span class="demo-tag">${escapeHTML(t('demoResidentPrefix'))}</span>` : ''}
              </div>
              <span class="tracker-sub tabular">
                ${escapeHTML(t('roomWord'))} ${escapeHTML(r.room)}-${escapeHTML(r.bed)} • ${formatCurrency(total)}
              </span>
            </div>
            <div class="tracker-action">
              <span class="badge ${isPaid ? 'badge-paid' : 'badge-pending'}">${escapeHTML(isPaid ? t('paid') : t('pending'))}</span>
              <button
                type="button"
                class="toggle-paid-btn ${isPaid ? 'mark-pending' : 'mark-paid'}"
                data-toggle-rent="${r.id}"
              >
                ${escapeHTML(isPaid ? t('markPending') : t('markPaid'))}
              </button>
            </div>
          </div>
        `;
      })
      .join('');
  }

  function renderWardenRent() {
    const paidCount = state.residents.filter((r) => r.rentStatus === 'paid').length;
    const pendingCount = TOTAL_BEDS - paidCount;

    return `
      ${renderWardenStatsBar()}

      <section class="card">
        <div class="section-header">
          <h2 class="section-title">${escapeHTML(t('rentTracker'))}</h2>
          <span class="section-sub tabular">${paidCount}/${TOTAL_BEDS} ${escapeHTML(t('paid'))}</span>
        </div>

        <div class="filter-row mb-10">
          <button type="button" class="filter-pill ${state.rentFilter === 'All' ? 'active' : ''}" data-rent-filter="All">${escapeHTML(t('filterAll'))} (${TOTAL_BEDS})</button>
          <button type="button" class="filter-pill ${state.rentFilter === 'pending' ? 'active' : ''}" data-rent-filter="pending">${escapeHTML(t('pending'))} (${pendingCount})</button>
          <button type="button" class="filter-pill ${state.rentFilter === 'paid' ? 'active' : ''}" data-rent-filter="paid">${escapeHTML(t('paid'))} (${paidCount})</button>
        </div>

        <div class="form-group">
          <input
            id="rent-search-input"
            type="search"
            class="input-control"
            value="${escapeHTML(state.rentSearch)}"
            placeholder="${escapeHTML(t('searchPlaceholder'))}"
            aria-label="${escapeHTML(t('searchPlaceholder'))}"
          />
        </div>

        <div id="rent-list-container" class="rent-tracker-list">
          ${renderRentRowsMarkup()}
        </div>
      </section>
    `;
  }

  function renderWardenNotices() {
    const activeHtml =
      state.notices.length === 0
        ? `<p class="section-sub">${escapeHTML(t('noNotices'))}</p>`
        : state.notices
            .map(
              (n) => `
          <div class="notice-item">
            <div class="notice-top">
              <h3 class="notice-title">${escapeHTML(n.title)}</h3>
              <span class="notice-tag">${escapeHTML(n.category)}</span>
            </div>
            <p class="notice-body">${escapeHTML(n.body)}</p>
            <div class="notice-footer-row">
              <span class="notice-time">${escapeHTML(formatDateTime(n.createdAt))}</span>
              <button type="button" class="btn-danger-sm" data-delete-notice="${n.id}">${escapeHTML(t('remove'))}</button>
            </div>
          </div>
        `
            )
            .join('');

    return `
      ${renderWardenStatsBar()}

      <section class="card">
        <div class="section-header">
          <h2 class="section-title">${escapeHTML(t('postNotice'))}</h2>
        </div>

        <form id="notice-form" novalidate>
          <div class="form-group">
            <label for="notice-title-input" class="form-label">${escapeHTML(t('noticeTitle'))}</label>
            <input id="notice-title-input" type="text" maxlength="80" class="input-control" placeholder="e.g. Generator Testing 4 PM" />
          </div>

          <div class="form-group">
            <label for="notice-cat-select" class="form-label">${escapeHTML(t('noticeCategory'))}</label>
            <select id="notice-cat-select" class="input-control">
              <option value="Maintenance">Maintenance</option>
              <option value="Meals">Meals</option>
              <option value="Rent">Rent</option>
              <option value="Rules">Rules</option>
              <option value="General">General</option>
            </select>
          </div>

          <div class="form-group">
            <label for="notice-body-input" class="form-label">${escapeHTML(t('noticeBody'))}</label>
            <textarea id="notice-body-input" class="input-control" maxlength="260" placeholder="Write announcement details..."></textarea>
          </div>

          <p id="notice-form-error" class="form-error hidden"></p>

          <button type="submit" class="btn-primary btn-full">${escapeHTML(t('publishNotice'))}</button>
        </form>
      </section>

      <section class="card">
        <div class="section-header">
          <h2 class="section-title">${escapeHTML(t('activeNotices'))}</h2>
          <span class="section-sub tabular">${state.notices.length}</span>
        </div>
        <div class="notice-list">${activeHtml}</div>
      </section>
    `;
  }

  function buildQrStickerMarkup(room) {
    const cleanRoom = (room || '204').trim() || '204';
    const targetUrl = buildQrTargetUrl(cleanRoom);
    const svg = QR_ENCODER.toSvg(targetUrl);

    return `
      <div class="qr-sticker-card">
        <div class="qr-sticker-brand">StaySync • Kaveri PG</div>
        <h3 class="qr-sticker-room tabular">${escapeHTML(t('roomWord'))} ${escapeHTML(cleanRoom)}</h3>
        <div class="qr-svg-wrap">${svg}</div>
        <p class="qr-sticker-cta">${escapeHTML(t('qrStickerCta'))}</p>
        <p class="qr-sticker-cats">${escapeHTML(t('catPlumbing'))} • ${escapeHTML(t('catElectrical'))} • ${escapeHTML(t('catWifi'))} • ${escapeHTML(t('catHousekeeping'))}</p>
        <div class="qr-url-preview no-print">${escapeHTML(targetUrl)}</div>
      </div>
    `;
  }

  function renderWardenQr() {
    const room = state.qrGeneratorRoom || '204';
    return `
      ${renderWardenStatsBar()}

      <section class="card">
        <div class="section-header">
          <h2 class="section-title">${escapeHTML(t('qrGenerator'))}</h2>
        </div>

        <div class="form-group">
          <label for="qr-room-input" class="form-label">${escapeHTML(t('enterRoomQr'))}</label>
          <input
            id="qr-room-input"
            type="text"
            maxlength="10"
            class="input-control tabular"
            value="${escapeHTML(room)}"
            placeholder="204"
          />
        </div>

        <div class="qr-preset-row mb-14">
          <button type="button" class="btn-secondary-sm" data-qr-preset="101">Room 101</button>
          <button type="button" class="btn-secondary-sm" data-qr-preset="204">Room 204</button>
          <button type="button" class="btn-secondary-sm" data-qr-preset="305">Room 305</button>
        </div>

        <div id="qr-preview-container">
          ${buildQrStickerMarkup(room)}
        </div>

        <div class="qr-btn-row">
          <button type="button" id="print-qr-btn" class="btn-primary">${escapeHTML(t('printSticker'))}</button>
          <button type="button" id="test-qr-btn" class="btn-secondary">${escapeHTML(t('testQrLink'))}</button>
        </div>
      </section>
    `;
  }

  function renderMain() {
    const main = document.getElementById('main-content');
    const res = getCurrentResident();

    if (state.role === 'resident') {
      if (state.residentTab === 'home') main.innerHTML = renderResidentHome(res);
      else if (state.residentTab === 'meals') main.innerHTML = renderResidentMeals(res);
      else if (state.residentTab === 'maintenance') main.innerHTML = renderResidentMaintenance(res);
      else main.innerHTML = renderResidentRent(res);
    } else if (state.role === 'cook') {
      main.innerHTML = renderCookView();
    } else {
      if (state.wardenTab === 'queue') main.innerHTML = renderWardenQueue();
      else if (state.wardenTab === 'rent') main.innerHTML = renderWardenRent();
      else if (state.wardenTab === 'notices') main.innerHTML = renderWardenNotices();
      else main.innerHTML = renderWardenQr();
    }
  }

  function renderReceiptContent(res) {
    const total = res.baseRent + res.electricityShare;
    const { monthYear, dueDate } = getBillingPeriod();
    return `
      <div class="receipt-head">
        <div>
          <h3 class="receipt-pg-name">StaySync — Kaveri PG</h3>
          <p class="receipt-pg-addr">Koramangala 4th Block, Bengaluru 560034</p>
        </div>
        <span class="receipt-stamp">PAID</span>
      </div>
      <div class="receipt-meta-grid tabular">
        <div>
          <span class="receipt-meta-lbl">Receipt No.</span>
          <span class="receipt-meta-val">${escapeHTML(res.receiptNo || 'SS-2026-1201')}</span>
        </div>
        <div>
          <span class="receipt-meta-lbl">Paid Date</span>
          <span class="receipt-meta-val">${escapeHTML(res.paidDate || '4 Dec 2026')}</span>
        </div>
        <div>
          <span class="receipt-meta-lbl">Resident</span>
          <span class="receipt-meta-val">${escapeHTML(res.name)}</span>
        </div>
        <div>
          <span class="receipt-meta-lbl">Room / Bed</span>
          <span class="receipt-meta-val">Room ${escapeHTML(res.room)} • Bed ${escapeHTML(res.bed)}</span>
        </div>
        <div>
          <span class="receipt-meta-lbl">Billing Period</span>
          <span class="receipt-meta-val">${escapeHTML(monthYear)}</span>
        </div>
        <div>
          <span class="receipt-meta-lbl">Payment Ref</span>
          <span class="receipt-meta-val">${escapeHTML(res.paymentRef || 'UPI')}</span>
        </div>
      </div>
      <div class="receipt-lines tabular">
        <div class="receipt-line">
          <span>Monthly PG Accommodation (${escapeHTML(monthYear)})</span>
          <strong>${formatCurrency(res.baseRent)}</strong>
        </div>
        <div class="receipt-line">
          <span>Shared Electricity Charges</span>
          <strong>${formatCurrency(res.electricityShare)}</strong>
        </div>
        <div class="receipt-line">
          <span>Due Date</span>
          <span>${escapeHTML(dueDate)}</span>
        </div>
        <div class="receipt-line total">
          <span>Total Paid</span>
          <span>${formatCurrency(total)}</span>
        </div>
      </div>
      <div class="receipt-foot">
        Generated via StaySync PG Operations • Digitally verified payment record
      </div>
    `;
  }

  function openReceiptModal() {
    const res = getCurrentResident();
    if (res.rentStatus !== 'paid') return;
    receiptModalOpen = true;
    document.getElementById('receipt-modal-title').textContent = t('receiptTitle');
    document.getElementById('print-receipt-btn').textContent = t('printSavePdf');
    document.getElementById('dismiss-receipt-btn').textContent = t('close');
    document.getElementById('printable-receipt').innerHTML = renderReceiptContent(res);
    document.getElementById('receipt-modal').classList.remove('hidden');
    document.body.dataset.printMode = 'receipt';
  }

  function closeReceiptModal() {
    receiptModalOpen = false;
    document.getElementById('receipt-modal').classList.add('hidden');
    if (document.body.dataset.printMode === 'receipt') {
      delete document.body.dataset.printMode;
    }
  }

  function renderAll() {
    renderHeader();
    renderBottomNav();
    renderMain();
  }

  function resetDemo() {
    const fresh = createSeedState();
    state = fresh;
    settingsOpen = false;
    closeReceiptModal();
    syncUrlParams(null, null);
    saveState();
    renderAll();
    showToast(t('demoResetDone'));
  }

  function toggleDemoBypass() {
    state.demoBypassCutoff = !state.demoBypassCutoff;
    saveState();
    renderAll();
    showToast(
      state.demoBypassCutoff
        ? `${t('demoBypassLabel')}: ON`
        : `${t('demoBypassLabel')}: OFF`
    );
  }

  function handleQrTrigger(room) {
    const clean = (room || '204').trim().slice(0, 10) || '204';
    state.role = 'resident';
    state.residentTab = 'maintenance';
    state.maintenanceForm.room = clean;
    state.maintenanceForm.qrAutofilled = true;
    syncUrlParams(clean, 'maintenance');
    saveState();
    renderAll();
    showToast(`${t('autofilledQr')}: ${t('roomWord')} ${clean}`);
    const descEl = document.getElementById('ticket-desc-input');
    if (descEl) descEl.focus();
  }

  /* Event Delegation */
  document.addEventListener('click', (e) => {
    const target = e.target;

    const langBtn = target.closest('.lang-btn');
    if (langBtn) {
      state.lang = langBtn.dataset.lang;
      saveState();
      renderAll();
      return;
    }

    const roleBtn = target.closest('.role-btn');
    if (roleBtn) {
      state.role = roleBtn.dataset.role;
      settingsOpen = false;
      syncUrlParams(null, null);
      saveState();
      renderAll();
      return;
    }

    if (target.closest('#settings-toggle-btn')) {
      settingsOpen = !settingsOpen;
      renderHeader();
      return;
    }

    if (target.closest('#header-bypass-toggle') || target.closest('[data-action="toggle-bypass"]')) {
      toggleDemoBypass();
      return;
    }

    if (target.closest('#header-reset-btn') || target.closest('#footer-reset-btn')) {
      resetDemo();
      return;
    }

    const navBtn = target.closest('[data-nav]');
    if (navBtn) {
      const [role, tab] = navBtn.dataset.nav.split(':');
      if (role === 'resident') state.residentTab = tab;
      else if (role === 'warden') state.wardenTab = tab;
      syncUrlParams(null, null);
      saveState();
      renderAll();
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }

    const jumpBtn = target.closest('[data-jump-tab]');
    if (jumpBtn) {
      state.residentTab = jumpBtn.dataset.jumpTab;
      saveState();
      renderAll();
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }

    const mealDayBtn = target.closest('[data-meal-day]');
    if (mealDayBtn) {
      state.mealDay = mealDayBtn.dataset.mealDay;
      saveState();
      renderMain();
      return;
    }

    const cookDayBtn = target.closest('[data-cook-day]');
    if (cookDayBtn) {
      state.cookDay = cookDayBtn.dataset.cookDay;
      saveState();
      renderMain();
      return;
    }

    const toggleMealBtn = target.closest('[data-toggle-meal]');
    if (toggleMealBtn) {
      const meal = toggleMealBtn.dataset.toggleMeal;
      const day = state.mealDay;
      if (isMealLocked(day, meal)) return;
      const res = getCurrentResident();
      const nextVal = !res.meals[day][meal];
      res.meals[day][meal] = nextVal;
      saveState();
      const newCount = getMealCounts(day)[meal];
      renderMain();
      showToast(
        `${t(meal)} (${t(day)}): ${nextVal ? t('optedIn') : t('skipped')} • ${newCount} ${t('plates')}`
      );
      return;
    }

    if (target.closest('#simulate-qr-btn')) {
      handleQrTrigger('204');
      return;
    }

    const catBtn = target.closest('[data-ticket-cat]');
    if (catBtn) {
      state.maintenanceForm.category = catBtn.dataset.ticketCat;
      saveState();
      renderMain();
      return;
    }

    if (target.closest('#download-receipt-btn')) {
      openReceiptModal();
      return;
    }

    if (target.closest('#close-receipt-btn') || target.closest('#dismiss-receipt-btn') || target === document.getElementById('receipt-modal')) {
      closeReceiptModal();
      return;
    }

    if (target.closest('#print-receipt-btn')) {
      document.body.dataset.printMode = 'receipt';
      window.print();
      return;
    }

    const filterBtn = target.closest('[data-ticket-filter]');
    if (filterBtn) {
      state.ticketFilter = filterBtn.dataset.ticketFilter;
      saveState();
      renderMain();
      return;
    }

    const advanceBtn = target.closest('[data-ticket-advance]');
    if (advanceBtn) {
      const id = advanceBtn.dataset.ticketAdvance;
      const nextStatus = advanceBtn.dataset.nextStatus;
      const tk = state.tickets.find((item) => item.id === id);
      if (tk) {
        tk.status = nextStatus;
        tk.updatedAt = Date.now();
        saveState();
        renderBottomNav();
        renderMain();
        showToast(`#${tk.id} (${t('roomWord')} ${tk.room}) → ${translateStatus(nextStatus)}`);
      }
      return;
    }

    const rentFilterBtn = target.closest('[data-rent-filter]');
    if (rentFilterBtn) {
      state.rentFilter = rentFilterBtn.dataset.rentFilter;
      saveState();
      renderMain();
      return;
    }

    const toggleRentBtn = target.closest('[data-toggle-rent]');
    if (toggleRentBtn) {
      const id = toggleRentBtn.dataset.toggleRent;
      const res = state.residents.find((r) => r.id === id);
      if (res) {
        const nextPaid = res.rentStatus !== 'paid';
        res.rentStatus = nextPaid ? 'paid' : 'pending';
        if (nextPaid) {
          const todayStr = new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
          res.paidDate = todayStr;
          res.paymentRef = res.paymentRef || `UPI-${Math.floor(100000000 + Math.random() * 899999999)}`;
          res.receiptNo = res.receiptNo || `SS-2026-${1300 + Math.floor(Math.random() * 800)}`;
        }
        saveState();
        renderBottomNav();
        renderMain();
        showToast(`${res.name} (${t('roomWord')} ${res.room}) → ${nextPaid ? t('paid') : t('pending')}`);
      }
      return;
    }

    const delNoticeBtn = target.closest('[data-delete-notice]');
    if (delNoticeBtn) {
      const nid = delNoticeBtn.dataset.deleteNotice;
      state.notices = state.notices.filter((n) => n.id !== nid);
      saveState();
      renderMain();
      showToast('Notice removed');
      return;
    }

    const qrPresetBtn = target.closest('[data-qr-preset]');
    if (qrPresetBtn) {
      state.qrGeneratorRoom = qrPresetBtn.dataset.qrPreset;
      saveState();
      renderMain();
      return;
    }

    if (target.closest('#print-qr-btn')) {
      const room = state.qrGeneratorRoom || '204';
      const printArea = document.getElementById('qr-print-area');
      printArea.innerHTML = buildQrStickerMarkup(room);
      document.body.dataset.printMode = 'qr';
      window.print();
      return;
    }

    if (target.closest('#test-qr-btn')) {
      handleQrTrigger(state.qrGeneratorRoom || '204');
    }
  });

  document.addEventListener('input', (e) => {
    const target = e.target;
    if (target.id === 'ticket-room-input') {
      state.maintenanceForm.room = target.value;
      state.maintenanceForm.qrAutofilled = false;
      target.classList.remove('qr-autofill-active');
      const badge = target.closest('.form-group')?.querySelector('.badge-qr');
      if (badge) badge.remove();
      saveState();
    } else if (target.id === 'ticket-desc-input') {
      state.maintenanceForm.description = target.value;
      saveState();
    } else if (target.id === 'rent-search-input') {
      state.rentSearch = target.value;
      const listEl = document.getElementById('rent-list-container');
      if (listEl) listEl.innerHTML = renderRentRowsMarkup();
      saveState();
    } else if (target.id === 'qr-room-input') {
      state.qrGeneratorRoom = target.value;
      const previewEl = document.getElementById('qr-preview-container');
      if (previewEl) previewEl.innerHTML = buildQrStickerMarkup(target.value);
      saveState();
    }
  });

  document.addEventListener('submit', (e) => {
    const form = e.target;
    if (form.id === 'ticket-form') {
      e.preventDefault();
      const room = (state.maintenanceForm.room || '').trim();
      const desc = (state.maintenanceForm.description || '').trim();
      const errEl = document.getElementById('ticket-form-error');

      if (!room) {
        errEl.textContent = t('errRoomRequired');
        errEl.classList.remove('hidden');
        return;
      }
      if (!desc) {
        errEl.textContent = t('errDescRequired');
        errEl.classList.remove('hidden');
        return;
      }

      const res = getCurrentResident();
      const now = Date.now();
      const newTicket = {
        id: `TS-${state.nextTicketSeq++}`,
        residentId: res.id,
        residentName: res.name,
        room,
        category: state.maintenanceForm.category,
        description: desc,
        status: 'Open',
        createdAt: now,
        updatedAt: now
      };

      state.tickets.unshift(newTicket);
      state.maintenanceForm.description = '';
      state.maintenanceForm.qrAutofilled = false;
      saveState();
      renderBottomNav();
      renderMain();
      showToast(`#${newTicket.id} submitted (${t('roomWord')} ${room})`);
    } else if (form.id === 'notice-form') {
      e.preventDefault();
      const titleInput = document.getElementById('notice-title-input');
      const catSelect = document.getElementById('notice-cat-select');
      const bodyInput = document.getElementById('notice-body-input');
      const errEl = document.getElementById('notice-form-error');

      const title = titleInput.value.trim();
      const body = bodyInput.value.trim();

      if (!title || !body) {
        errEl.textContent = t('errNoticeRequired');
        errEl.classList.remove('hidden');
        return;
      }

      state.notices.unshift({
        id: `not-${Date.now()}`,
        title,
        category: catSelect.value,
        body,
        createdAt: Date.now()
      });

      saveState();
      renderMain();
      showToast('Pinned notice published');
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (receiptModalOpen) closeReceiptModal();
      else if (settingsOpen) {
        settingsOpen = false;
        renderHeader();
      }
    }
  });

  window.addEventListener('afterprint', () => {
    if (document.body.dataset.printMode === 'qr') {
      delete document.body.dataset.printMode;
    }
  });

  window.addEventListener('storage', (e) => {
    if (e.key === STORAGE_KEY) {
      state = loadState();
      renderAll();
    }
  });

  /* Refresh cutoff states and local clock every 30s */
  setInterval(() => {
    if (state.role === 'cook' || (state.role === 'resident' && state.residentTab === 'meals')) {
      renderMain();
    }
  }, 30000);

  applyQueryParamsOnLoad();
  renderAll();
})();
