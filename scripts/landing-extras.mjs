const SPEC = {
  schemeMode: "after",
  waMessage: ["أبي أسأل عن قصة العباية والمقاس", "I want to ask about the abaya cut and the size"],
  phone: "01153958512",
  email: "",
  partnerMark: false,
  stat: {
    key: "5d0e6ac8-bf59-4c74-8b85-e3a7c9fb4d56",
    kicker: ["الورشة", "The house"],
    title: ["أرقام الدار", "House numbers"],
    items: [
      [["١٢ سنة", "12 years"], ["في التفصيل", "Of tailoring"]],
      [["٤٠ عباية", "40 abayas"], ["تُفصل كل أسبوع", "Cut each week"]],
      [["١٨ مدينة", "18 cities"], ["يصلها الشحن", "Reached by shipping"]],
    ],
  },
  brand: {
    key: "6e1f7bd9-c06a-4d85-9c96-f4b8d0ac5e67",
    kicker: ["القماش", "Cloth"],
    title: ["بيوت القماش", "Cloth houses"],
    items: [
      [["كريب ياباني", "Japanese crepe"], ["سقوط ناعم", "A soft fall"], "7641148"],
      [["لينو", "Linen"], ["خامة الصيف", "Summer cloth"], "6276056"],
      [["حرير مغسول", "Washed silk"], ["لمعة هادئة", "A quiet sheen"], "1487809"],
      [["جورجيت", "Georgette"], ["طبقة خفيفة", "A light layer"], "7598386"],
    ],
  },
  partner: {
    key: "7f2a8ce0-d17b-4e96-8da7-a5c9e1bd6f78",
    kicker: ["القص", "The cut"],
    title: ["شركاء النجاح", "Partners"],
    items: [
      [["مشغل التفصيل", "Tailoring workshop"], ["الرياض", "Riyadh"]],
      [["بيت التطريز", "Embroidery house"], ["جدة", "Jeddah"]],
      [["دار القص", "Cutting house"], ["الخبر", "Khobar"]],
    ],
  },
  contact: {
    key: "8a3b9df1-e28c-4fa7-9eb8-b6d0f2ce7089",
    kicker: ["المقاس", "The size"],
    title: ["تواصل سريع", "Quick contact"],
    text: ["اكتبي الطول والمقاس، ونرد قبل قص القماش.", "Send the length and the size, and we reply before the cloth is cut."],
    phoneText: ["اتصلي بالدار", "Call the house"],
    waText: ["اكتبي للمقاس", "Ask about the size"],
  },
};

export function applyLandingExtras(ctx) {
  const { components, catalog, templates, L, text, color, sw, drop, line, collection, image, url, scheme, KEY } = ctx;
  const spec = SPEC;

  if (!components.some((item) => item.name === "house-figures")) {
    const made = blocks({ L, text, color, collection, image, url, scheme, sw, spec });
    components.push(...made);
    if (spec.schemeMode === "after") made.forEach((item) => item.fields.push(scheme()));
  }

  if (Array.isArray(catalog)) {
    const names = ["house-figures", "fabric-houses", "arch-partners", "invite-card"];
    names.slice().forEach((name) => {
      if (!catalog.includes(name)) catalog.push(name);
    });
  }

  const required = ["house-figures", "fabric-houses", "arch-partners", "invite-card"];
  for (const template of templates) {
    template.order = [...template.order, ...required];
  }
}

function blocks({ L, text, color, collection, image, url, scheme, sw, spec }) {
  const end = (fields) => {
    fields.push(color("bg_color", "لون الخلفية"));
    if (spec.schemeMode === "field") fields.push(scheme());
    return fields;
  };
  const partnerFields = [
    ...(spec.partnerMark ? [text("mark", "العلامة", L("٢٤", "24"))] : []),
    text("name", "الاسم", L("الشريك", "Partner")),
    text("note", "السطر", L("الدور", "Role")),
  ];
  return [
    {
      title: "أرقام الدار (إحصائيات)",
      icon: "sicon-calculator",
      name: "house-figures",
      key: spec.stat.key,
      image: "",
      props: { "min-height": "180px" },
      fields: end([
        text("kicker", "السطر الصغير", L(...spec.stat.kicker)),
        text("title", "العنوان", L(...spec.stat.title)),
        text("subtitle", "السطر تحت العنوان", L("", "")),
        sw("count_up", "حركة العد", true, "الأرقام تعدّ من الصفر أول ما يظهر القسم. النص حول الرقم يبقى كما هو."),
        collection("items", "رقم", [
          text("value", "الرقم", L("١٢", "12")),
          text("label", "الوصف", L("وصف الرقم", "What the number means")),
        ], spec.stat.items.map(([value, label]) => ({ value: L(...value), label: L(...label) })), 1, 4),
      ]),
    },
    {
      title: "بيوت القماش (الماركات)",
      icon: "sicon-star2",
      name: "fabric-houses",
      key: spec.brand.key,
      image: "",
      props: { "min-height": "160px" },
      fields: end([
        text("kicker", "السطر الصغير", L(...spec.brand.kicker)),
        text("title", "العنوان", L(...spec.brand.title)),
        text("subtitle", "السطر تحت العنوان", L("", "")),
        collection("items", "ماركة", [
          image("image", "الشعار", "اختياري. المقاس المقترح 240×80 بكسل بخلفية شفافة."),
          text("name", "الاسم", L("الماركة", "Brand")),
          text("note", "السطر", L("الخامة", "Material")),
          url("url", "الرابط", ""),
        ], spec.brand.items.map(([name, note, photo]) => ({
          image: photo ? `https://images.pexels.com/photos/${photo}/pexels-photo-${photo}.jpeg?auto=compress&cs=tinysrgb&w=480` : "",
          name: L(...name),
          note: L(...note),
          url: "",
        })), 1, 8),
      ]),
    },
    {
      title: "أقواس الشركاء (شركاء النجاح)",
      icon: "sicon-store",
      name: "arch-partners",
      key: spec.partner.key,
      image: "",
      props: { "min-height": "180px" },
      fields: end([
        text("kicker", "السطر الصغير", L(...spec.partner.kicker)),
        text("title", "العنوان", L(...spec.partner.title)),
        text("subtitle", "السطر تحت العنوان", L("", "")),
        collection("items", "شريك", partnerFields, spec.partner.items.map((row) => (
          spec.partnerMark
            ? { mark: L(...row[0]), name: L(...row[1]), note: L(...row[2]) }
            : { name: L(...row[0]), note: L(...row[1]) }
        )), 1, 8),
      ]),
    },
    {
      title: "بطاقة الدعوة (تواصل سريع)",
      icon: "sicon-link",
      name: "invite-card",
      key: spec.contact.key,
      image: "",
      props: { "min-height": "160px" },
      fields: end([
        text("kicker", "السطر الصغير", L(...spec.contact.kicker)),
        text("title", "العنوان", L(...spec.contact.title)),
        text("subtitle", "السطر تحت العنوان", L(...(spec.contact.text || ["", ""]))),
        text("text", "جملة القسم", L(...(spec.contact.text || ["", ""]))),
        text("phone_label", "عنوان الاتصال", L("اتصال", "Call")),
        text("phone", "رقم الاتصال", spec.phone, { multilang: false }),
        text("phone_text", "نص الاتصال", L(...spec.contact.phoneText)),
        text("whatsapp_label", "عنوان واتساب", L("واتساب", "WhatsApp")),
        text("whatsapp", "رقم واتساب", "201153958512", { multilang: false }),
        text("whatsapp_text", "نص واتساب", L(...spec.contact.waText)),
        text("whatsapp_message", "الرسالة الجاهزة", L(...spec.waMessage)),
        text("email_label", "عنوان البريد", L("البريد", "Email")),
        text("email", "البريد", spec.email, { multilang: false }),
      ]),
    },
  ];
}
