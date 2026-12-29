import { useCallback, useEffect, useState } from 'react';
import type { EntryCategory, EntryType, Locale } from '../types/wiki';

const STORAGE_KEY = 'create-wiki-locale';

export interface Dictionary {
  brand: {
    prefix: string;
    title: string;
    subtitle: string;
  };
  intro: {
    badge: string;
    skip: string;
  };
  nav: {
    home: string;
    blocks: string;
    farms: string;
    builds: string;
    admin: string;
    backToWiki: string;
    langToggleAria: string;
  };
  hero: {
    issueTag: string;
    lead: string;
    scrollCue: string;
    ctaBlocks: string;
    ctaBuilds: string;
  };
  portals: {
    kicker: string;
    heading: string;
    lead: string;
    blocksTitle: string;
    blocksPitch: string;
    blocksCta: string;
    farmsTitle: string;
    farmsPitch: string;
    farmsCta: string;
    buildsTitle: string;
    buildsPitch: string;
    buildsCta: string;
  };
  blocks: {
    sectionKicker: string;
    sectionTitle: string;
    sectionLead: string;
    searchPlaceholder: string;
    allCategories: string;
    clearFilters: string;
    inspectCta: string;
  };
  farms: {
    sectionKicker: string;
    sectionTitle: string;
    sectionLead: string;
    recipeLabel: string;
    openGuide: string;
  };
  builds: {
    sectionKicker: string;
    sectionTitle: string;
    sectionLead: string;
    blueprintLabel: string;
    openBlueprint: string;
  };
  modal: {
    eli5Heading: string;
    stepsHeading: string;
    ingredientsHeading: string;
    funFactHeading: string;
    close: string;
    stepPrefix: string;
  };
  categories: Record<EntryCategory, string>;
  types: Record<EntryType, string>;
  states: {
    loadingTitle: string;
    errorTitle: string;
    errorDesc: string;
    retry: string;
    emptyTitle: string;
    emptyDesc: string;
  };
  admin: {
    title: string;
    subtitle: string;
    pinTitle: string;
    pinDesc: string;
    pinPlaceholder: string;
    pinHint: string;
    unlockBtn: string;
    unlocking: string;
    invalidPin: string;
    lockBtn: string;
    searchPlaceholder: string;
    editHeading: string;
    createHeading: string;
    livePreview: string;
    saveBtn: string;
    saving: string;
    deleteBtn: string;
    confirmDelete: string;
    cancelBtn: string;
    savedToast: string;
    deletedToast: string;
    uploadMedia: string;
    uploading: string;
    removeMedia: string;
    mediaHint: string;
    addStep: string;
    addIngredient: string;
    fields: {
      type: string;
      category: string;
      slug: string;
      titleEn: string;
      titleTh: string;
      taglineEn: string;
      taglineTh: string;
      eli5En: string;
      eli5Th: string;
      funFactEn: string;
      funFactTh: string;
      steps: string;
      ingredients: string;
      mediaUrl: string;
      visualKey: string;
      accentTone: string;
      sortOrder: string;
    };
  };
}

export const DICTIONARIES: Record<Locale, Dictionary> = {
  en: {
    brand: {
      prefix: 'CREATE',
      title: 'AERONAUTICS',
      subtitle: 'VISUAL FIELD GUIDE',
    },
    intro: {
      badge: 'WORKSHOP ARCHIVE',
      skip: 'SKIP INTRO',
    },
    nav: {
      home: 'Home',
      blocks: 'Blocks',
      farms: 'EZ Farms',
      builds: 'Builds',
      admin: 'Admin Studio',
      backToWiki: 'Back to Field Guide',
      langToggleAria: 'Switch language between English and Thai',
    },
    hero: {
      issueTag: 'FIELD MANUAL // EN · TH',
      lead: 'Every spinning gear, hot-air envelope, starter farm, and flying contraption explained so clearly a 5-year-old could launch an airship.',
      scrollCue: 'SCROLL TO LAUNCH',
      ctaBlocks: 'Explore Blocks',
      ctaBuilds: 'Basic Builds',
    },
    portals: {
      kicker: 'CHOOSE YOUR CHAPTER',
      heading: 'OPEN THE WORKSHOP',
      lead: 'Jump straight into the interactive block catalog, tiny starter resource farms, or foolproof first-launch blueprints.',
      blocksTitle: 'AERONAUTICS BLOCKS',
      blocksPitch:
        'Hot air envelopes, smart propellers, levitite stones, cockpit dials, and off-road tunnel drills — every block explained in plain playful English & Thai.',
      blocksCta: 'Open Blocks Wiki',
      farmsTitle: 'EZ STARTER FARMS',
      farmsPitch:
        'Three stress-free Create machines for endless Iron, Andesite Alloy, and Brass before you build your fleet.',
      farmsCta: 'Open EZ Farms',
      buildsTitle: 'BASIC STARTER BUILDS',
      buildsPitch:
        'Follow two simple step-by-step blueprints to launch your very first flying airship and bouncy off-road car.',
      buildsCta: 'Open Builds',
    },
    blocks: {
      sectionKicker: 'WORKSHOP CATALOG',
      sectionTitle: 'AERONAUTICS BLOCKS',
      sectionLead: 'Tap any contraption plate for an animated schematic, ingredients, and toddler-simple step-by-step instructions.',
      searchPlaceholder: 'Search blocks (e.g. propeller, levitite, ใบพัด)...',
      allCategories: 'All Blocks',
      clearFilters: 'Reset filters',
      inspectCta: 'Inspect',
    },
    farms: {
      sectionKicker: 'RESOURCE LOOPS',
      sectionTitle: 'EZ STARTER FARMS',
      sectionLead: 'Three tiny, stress-free Create machines for unlimited Iron, Andesite Alloy, and Brass before building your fleet.',
      recipeLabel: 'AUTOMATION LOOP',
      openGuide: 'Open Farm Guide',
    },
    builds: {
      sectionKicker: 'FIRST LAUNCH',
      sectionTitle: 'BASIC STARTER BUILDS',
      sectionLead: 'Ready to move? Follow these two foolproof starter blueprints to build your very first flying airship and off-road car.',
      blueprintLabel: 'STARTER BLUEPRINT',
      openBlueprint: 'Open Blueprint',
    },
    modal: {
      eli5Heading: 'Explain Like I’m 5',
      stepsHeading: 'How To Use It',
      ingredientsHeading: 'Parts Needed',
      funFactHeading: 'Workshop Pro Tip',
      close: 'Close dossier',
      stepPrefix: 'STEP',
    },
    categories: {
      FLIGHT: 'Flight & Lift',
      PHYSICS: 'Physics & Core',
      SENSORS: 'Sensors & Signals',
      OFFROAD: 'Offroad & Drills',
      STARTER_FARM: 'EZ Starter Farms',
      STARTER_BUILD: 'Basic Builds',
    },
    types: {
      BLOCK: 'Block',
      FARM: 'EZ Farm',
      BUILD: 'Starter Build',
    },
    states: {
      loadingTitle: 'Warming Up The Boiler...',
      errorTitle: 'Workshop Link Offline',
      errorDesc: 'Could not connect to the Spring Boot wiki server.',
      retry: 'Reconnect',
      emptyTitle: 'No Matching Plates',
      emptyDesc: 'Try a different keyword or reset your category filter.',
    },
    admin: {
      title: 'ADMIN STUDIO',
      subtitle: 'Add, edit, or attach screenshots & GIFs to any wiki entry in real time.',
      pinTitle: 'WORKSHOP KEYPAD',
      pinDesc: 'Enter the Admin PIN to unlock live editing and media uploads.',
      pinPlaceholder: 'Enter PIN...',
      pinHint: 'Dev default PIN: 1234',
      unlockBtn: 'Unlock Studio',
      unlocking: 'Checking PIN...',
      invalidPin: 'Incorrect PIN. Please try again.',
      lockBtn: 'Lock Studio',
      searchPlaceholder: 'Filter entries...',
      editHeading: 'Edit Entry',
      createHeading: 'Create New Entry',
      livePreview: 'Live Card Preview',
      saveBtn: 'Save Changes',
      saving: 'Saving...',
      deleteBtn: 'Delete Entry',
      confirmDelete: 'Delete this entry permanently?',
      cancelBtn: 'Cancel',
      savedToast: 'Saved to wiki database!',
      deletedToast: 'Entry deleted.',
      uploadMedia: 'Upload Image / GIF',
      uploading: 'Uploading...',
      removeMedia: 'Remove Image',
      mediaHint: 'PNG, JPG, WebP, or GIF up to 10MB.',
      addStep: 'Add Step',
      addIngredient: 'Add Part',
      fields: {
        type: 'Entry Type',
        category: 'Category',
        slug: 'Slug (auto if blank)',
        titleEn: 'Title (EN)',
        titleTh: 'Title (TH)',
        taglineEn: 'Short Tagline (EN)',
        taglineTh: 'Short Tagline (TH)',
        eli5En: 'ELI5 Explanation (EN)',
        eli5Th: 'ELI5 Explanation (TH)',
        funFactEn: 'Pro Tip / Fun Fact (EN)',
        funFactTh: 'Pro Tip / Fun Fact (TH)',
        steps: 'Step-by-Step Guide',
        ingredients: 'Ingredients / Parts',
        mediaUrl: 'Media URL or Uploaded File',
        visualKey: 'SVG Diagram Key',
        accentTone: 'Accent Tone',
        sortOrder: 'Sort Order',
      },
    },
  },
  th: {
    brand: {
      prefix: 'CREATE',
      title: 'AERONAUTICS',
      subtitle: 'คู่มือภาพวิศวกรลอยฟ้า',
    },
    intro: {
      badge: 'แฟ้มคู่มือโรงช่าง',
      skip: 'ข้ามอินโทร',
    },
    nav: {
      home: 'หน้าแรก',
      blocks: 'บล็อก',
      farms: 'ฟาร์มง่าย',
      builds: 'ต่อยาน',
      admin: 'แอดมิน',
      backToWiki: 'กลับหน้าคู่มือ',
      langToggleAria: 'สลับภาษาไทยและอังกฤษ',
    },
    hero: {
      issueTag: 'คู่มือภาคสนาม // ไทย · EN',
      lead: 'รวมทุกเฟือง ลูกโป่งลมร้อน ฟาร์มเริ่มต้น และเรือเหาะฟิสิกส์ อธิบายเข้าใจง่ายแบบเด็ก 5 ขวบก็ต่อเรือขึ้นฟ้าได้!',
      scrollCue: 'เลื่อนลงเพื่อปล่อยเรือ',
      ctaBlocks: 'สำรวจบล็อก',
      ctaBuilds: 'แบบต่อเริ่มต้น',
    },
    portals: {
      kicker: 'เลือกหมวดที่อยากเรียนรู้',
      heading: 'เปิดประตูโรงช่าง',
      lead: 'เลือกเข้าสารานุกรมบล็อกทั้งหมด ฟาร์มวัตถุดิบสุดง่าย หรือพิมพ์เขียวต่อเรือเหาะและรถคันแรกของคุณ',
      blocksTitle: 'สารานุกรมบล็อก AERONAUTICS',
      blocksPitch:
        'ผ้าใบลูกโป่งลมร้อน ใบพัดอัจฉริยะ หินลอยฟ้า เซนเซอร์ห้องนักบิน และหัวเจาะอุโมงค์ อธิบายเข้าใจง่ายทุกชิ้น',
      blocksCta: 'เปิดหน้าบล็อก',
      farmsTitle: 'ฟาร์มเริ่มต้นสุดง่าย',
      farmsPitch:
        'เครื่องจักรขนาดจิ๋วปั๊ม เหล็ก แอนดีไซต์ และทองเหลืองแบบไม่จำกัด ก่อนเริ่มสร้างกองเรือเหาะของคุณ',
      farmsCta: 'เปิดหน้าฟาร์ม',
      buildsTitle: 'แบบต่อเรือ & รถเริ่มต้น',
      buildsPitch:
        'ทำตามพิมพ์เขียวสุดง่ายทีละขั้น เพื่อปล่อยเรือเหาะลอยฟ้าและรถออฟโรดคันแรกของคุณ',
      buildsCta: 'เปิดหน้าพิมพ์เขียว',
    },
    blocks: {
      sectionKicker: 'สารานุกรมบล็อก',
      sectionTitle: 'บล็อก AERONAUTICS',
      sectionLead: 'คลิกที่การ์ดไหนก็ได้เพื่อดูภาพไดอะแกรมขยับได้ รายการชิ้นส่วน และวิธีใช้ทีละขั้นตอนแบบเข้าใจง่ายสุดๆ',
      searchPlaceholder: 'ค้นหาบล็อก (เช่น ใบพัด, เลวิไทต์, propeller)...',
      allCategories: 'บล็อกทั้งหมด',
      clearFilters: 'ล้างตัวกรอง',
      inspectCta: 'เปิดอ่าน',
    },
    farms: {
      sectionKicker: 'สายพานวัตถุดิบ',
      sectionTitle: 'ฟาร์มเริ่มต้นสุดง่าย',
      sectionLead: 'เครื่องจักรขนาดจิ๋วปั๊ม เหล็ก แอนดีไซต์ และทองเหลืองแบบไม่จำกัด ก่อนเริ่มสร้างกองเรือเหาะของคุณ',
      recipeLabel: 'ลูปอัตโนมัติ',
      openGuide: 'เปิดวิธีสร้างฟาร์ม',
    },
    builds: {
      sectionKicker: 'ปล่อยยานลำแรก',
      sectionTitle: 'แบบต่อเรือ & รถเริ่มต้น',
      sectionLead: 'พร้อมออกซิ่งหรือยัง? ทำตามพิมพ์เขียวสุดง่ายนี้เพื่อสร้างเรือเหาะและรถออฟโรดคันแรกของคุณ',
      blueprintLabel: 'พิมพ์เขียวเริ่มต้น',
      openBlueprint: 'เปิดพิมพ์เขียว',
    },
    modal: {
      eli5Heading: 'อธิบายง่ายๆ แบบเข้าใจในไม่กี่วิ',
      stepsHeading: 'วิธีใช้งานทีละขั้น',
      ingredientsHeading: 'ชิ้นส่วนที่ต้องเตรียม',
      funFactHeading: 'ทริกลับจากช่างใหญ่',
      close: 'ปิดหน้าต่าง',
      stepPrefix: 'ขั้นที่',
    },
    categories: {
      FLIGHT: 'การบิน & แรงยก',
      PHYSICS: 'ฟิสิกส์ & แกนหลัก',
      SENSORS: 'เซนเซอร์ & สัญญาณ',
      OFFROAD: 'ออฟโรด & หัวเจาะ',
      STARTER_FARM: 'ฟาร์มเริ่มต้น',
      STARTER_BUILD: 'แบบต่อเริ่มต้น',
    },
    types: {
      BLOCK: 'บล็อก',
      FARM: 'ฟาร์มเริ่มต้น',
      BUILD: 'แบบต่อเริ่มต้น',
    },
    states: {
      loadingTitle: 'กำลังอุ่นหม้อต้มไอน้ำ...',
      errorTitle: 'เชื่อมต่อโรงช่างไม่ได้',
      errorDesc: 'ไม่พบเซิร์ฟเวอร์ Spring Boot กรุณาตรวจสอบการเชื่อมต่อ',
      retry: 'ลองเชื่อมต่อใหม่',
      emptyTitle: 'ไม่พบบล็อกที่ค้นหา',
      emptyDesc: 'ลองเปลี่ยนคำค้นหา หรือกดล้างตัวกรองหมวดหมู่',
    },
    admin: {
      title: 'สตูดิโอแอดมิน',
      subtitle: 'เพิ่ม แก้ไข หรืออัปโหลดรูปภาพและ GIF ประกอบให้คู่มือได้ทันที',
      pinTitle: 'รหัสผ่านเข้าโรงช่าง',
      pinDesc: 'กรอกรหัส PIN แอดมินเพื่อปลดล็อกการแก้ไขและอัปโหลดไฟล์สื่อ',
      pinPlaceholder: 'กรอกรหัส PIN...',
      pinHint: 'รหัสเริ่มต้นสำหรับพัฒนา: 1234',
      unlockBtn: 'ปลดล็อกสตูดิโอ',
      unlocking: 'กำลังตรวจสอบ PIN...',
      invalidPin: 'รหัส PIN ไม่ถูกต้อง กรุณาลองใหม่',
      lockBtn: 'ล็อกสตูดิโอ',
      searchPlaceholder: 'ค้นหารายการ...',
      editHeading: 'แก้ไขรายการ',
      createHeading: 'สร้างรายการใหม่',
      livePreview: 'ตัวอย่างการ์ดแบบเรียลไทม์',
      saveBtn: 'บันทึกการเปลี่ยนแปลง',
      saving: 'กำลังบันทึก...',
      deleteBtn: 'ลบรายการนี้',
      confirmDelete: 'ยืนยันการลบรายการนี้อย่างถาวร?',
      cancelBtn: 'ยกเลิก',
      savedToast: 'บันทึกลงฐานข้อมูลเรียบร้อย!',
      deletedToast: 'ลบรายการเรียบร้อยแล้ว',
      uploadMedia: 'อัปโหลดรูป / GIF',
      uploading: 'กำลังอัปโหลด...',
      removeMedia: 'ลบรูปออก',
      mediaHint: 'รองรับ PNG, JPG, WebP หรือ GIF ขนาดไม่เกิน 10MB',
      addStep: 'เพิ่มขั้นตอน',
      addIngredient: 'เพิ่มชิ้นส่วน',
      fields: {
        type: 'ประเภท',
        category: 'หมวดหมู่',
        slug: 'Slug (เว้นว่างให้สร้างอัตโนมัติ)',
        titleEn: 'ชื่อหัวข้อ (EN)',
        titleTh: 'ชื่อหัวข้อ (TH)',
        taglineEn: 'คำโปรยสั้น (EN)',
        taglineTh: 'คำโปรยสั้น (TH)',
        eli5En: 'คำอธิบาย ELI5 (EN)',
        eli5Th: 'คำอธิบาย ELI5 (TH)',
        funFactEn: 'เกร็ดความรู้ / ทริค (EN)',
        funFactTh: 'เกร็ดความรู้ / ทริค (TH)',
        steps: 'วิธีใช้งานทีละขั้น',
        ingredients: 'รายการชิ้นส่วน',
        mediaUrl: 'ลิงก์รูปภาพหรือไฟล์ที่อัปโหลด',
        visualKey: 'คีย์ไดอะแกรม SVG',
        accentTone: 'โทนสีเน้น',
        sortOrder: 'ลำดับการแสดงผล',
      },
    },
  },
};

function getInitialLocale(): Locale {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'th') return saved;
  } catch {
    // ignore storage restriction
  }
  return 'en';
}

export function useLocale() {
  const [locale, setLocaleState] = useState<Locale>(getInitialLocale);

  useEffect(() => {
    document.documentElement.lang = locale;
    try {
      window.localStorage.setItem(STORAGE_KEY, locale);
    } catch {
      // ignore
    }
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
  }, []);

  const toggleLocale = useCallback(() => {
    setLocaleState((prev) => (prev === 'en' ? 'th' : 'en'));
  }, []);

  return {
    locale,
    setLocale,
    toggleLocale,
    t: DICTIONARIES[locale],
  };
}
