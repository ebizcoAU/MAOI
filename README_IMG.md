# TalkPOS VN — Image Generation Prompts

Brand palette for all images:
- Dark tones: #0D0D0D / #141414 backgrounds
- Accent red #E8381A, gold #F5A623
- Vietnamese street / market aesthetic — documentary, NOT stock photo corporate
- People: real Vietnamese tiểu thương (40–60 years old, weathered, authentic)

---

## HERO & SECTION BACKGROUNDS

### hero-bg.jpg
Used in: Hero.tsx — desktop background (≥768px)
Size: 1920×1080px, landscape
**Critical composition:** Subject must sit in the CENTRE of the frame (45–55%).
Left 40% will have text overlaid (so keep it darker/simpler there).
Right 30% must be open/blurred — no strong faces — because the phone mockup sits there.
The vendor herself is the visual bridge between the two columns.

Prompt:
  A busy Vietnamese street market at dawn, Gò Vấp District Ho Chi Minh City.
  A middle-aged Vietnamese woman vendor (50s, nón lá, apron) manages her food stall
  CENTRED in frame — pho bowls, bánh mì, open flame wok visible around her.
  LEFT side of frame: darker, slightly underexposed street or stall edge — 
  text will overlay here so keep it simple and dark.
  RIGHT side of frame: blurred market street, bokeh lights, soft background stalls —
  no strong subject, deliberately open for UI overlay.
  Warm golden morning light on the vendor, shallow depth of field.
  Photojournalistic style, Magnum Photos aesthetic.
  No text, no logos. Vendor centred at 50% — left darker, right open and blurred.

### hero-bg-mobile.jpg
Used in: Hero.tsx — mobile only (<768px), shown with stronger dark overlay
Size: 750×1200px, portrait
**Critical composition:** Single-column layout on mobile — no phone mockup,
just text over image. Subject centred. Top portion most important.

Prompt:
  Close portrait of a Vietnamese woman vendor (50s, nón lá) at her market stall.
  Upper body, warm golden morning light, slight smile — confident, weathered, real.
  Background: blurred pho stall, smoke, warm bokeh. Subject centred, fills upper 60%.
  Vertical format. Photojournalistic, Magnum Photos aesthetic. No text, no logos.
  Image will have a dark overlay applied — avoid very dark scenes, keep subject bright.

### voice-demo.jpg
Used in: VoiceSection.tsx — blurred atmospheric background
Size: 1200×600px

Prompt:
  Close-up of weathered Vietnamese hands holding a mid-range Android phone.
  Person is clearly speaking — mouth slightly open.
  Background: blurred market stall. Warm side light.
  Focus on hands and phone. No screen content visible.

---

## RESEARCH & EMOTION

### research-street.jpg
Used in: TheProblem.tsx — fieldwork location banner
Size: 1200×500px, wide landscape

Prompt:
  Documentary photograph of a narrow commercial street in Gò Vấp District HCMC.
  Morning light. Multiple small HKD businesses visible — food stalls, grocery, hair salon.
  Motorbikes parked. Handwritten price signs. Authentic street life.
  Wide angle, golden hour. No readable faces (privacy). Slightly desaturated.

### tax-anxiety.jpg
Used in: TheProblem.tsx — emotion illustration
Size: 800×500px

Prompt:
  Vietnamese small business owner (woman, 50s) at a simple wooden table,
  worried expression, looking at a stack of official-looking papers and her phone.
  Evening light, single lamp. Dark background.
  The papers show Vietnamese government letterhead but no readable text.
  Documentary feel. Anxious but not dramatic.

---

## PRICING

### pricing-banh-mi.jpg
Used in: Pricing.tsx — beside "4 ổ bánh mì" tagline
Size: 400×300px

Prompt:
  Four bánh mì sandwiches on a simple wooden board.
  Vietnamese street food aesthetic. Warm overhead light.
  Price tag showing "25K" on one. Slightly overhead angle.
  Casual food photography, not luxury.

---

## BUSINESS TEMPLATES (Templates.tsx)
Size: 600×400px each

### template-counter.jpg
  Vietnamese street food counter from behind vendor. Pho bowls, bánh mì visible.
  Busy rush. Warm tones. Overhead fluorescent + street light mix.

### template-table.jpg
  Interior of Vietnamese nhà hàng at night. Round tables, family groups, red lanterns.
  Mid-range, not luxury. Lively atmosphere.

### template-retail.jpg
  Inside a Vietnamese tạp hóa. Packed shelves, barcode scanner visible on counter.
  Fluorescent light. Cluttered, authentic. Owner visible in background.

### template-service.jpg
  Vietnamese hair salon or nail salon. 2–3 chairs, mirrors, product shelf.
  Everyday urban service business. Bright interior.

### template-rental.jpg
  Lobby of Vietnamese nhà nghỉ / mini-hotel. Simple reception desk, room key rack.
  Clean but modest. Fan on ceiling. Tiled floor.

---

## KITCHEN & QUEUE DISPLAY SYSTEM (KitchenDisplay.tsx)
Size: 800×500px each — show real-world screens mounted/in-use in Vietnamese food businesses

### kitchen-display.jpg
Used in: KitchenDisplay.tsx — KDS photo
Size: 800×500px

Prompt:
  A Vietnamese pho or bánh mì kitchen. On the wall, a cheap Android tablet mounted
  in a protective case shows a simple order list in Vietnamese — table numbers,
  dish names, timestamps. Colour-coded rows (orange = cooking, green = ready).
  Background: wok smoke, steam, stainless prep bench. Documentary style.
  No branded UI visible. Real working kitchen, not staged.

### customer-display.jpg
Used in: KitchenDisplay.tsx — customer-facing display photo
Size: 800×500px

Prompt:
  Counter of a Vietnamese street food stall. A small Android tablet faces the customer,
  showing order confirmation — item names in Vietnamese, total in VND (e.g. 85.000đ),
  green checkmark. Customer's hands visible across counter, about to pay.
  Warm light. Slightly overhead angle. Authentic, not corporate.

### queue-display.jpg
Used in: KitchenDisplay.tsx — queue board photo
Size: 800×500px

Prompt:
  A busy Vietnamese food court or quán ăn. On the wall, a large flat-screen TV
  displays a queue number board — big bold numbers (47, 48, 49) with status
  (Sẵn sàng / Đang làm) in high-contrast dark background with amber text.
  Customers in foreground looking at the screen. Fluorescent + LED lighting mix.
  No branded logos visible.

---

## Recommended generation tools
  - Midjourney v6 (best for documentary/photojournalistic style)
  - DALL-E 3 (good for specific scene compositions)
  - Adobe Firefly (if licensing is a concern)

## Export settings
  - Format: .jpg, quality 85%, progressive encoding
  - Avoid: stock photo poses, Western faces, luxury aesthetics
  - Goal: images a tiểu thương in Gò Vấp would recognise as their own life