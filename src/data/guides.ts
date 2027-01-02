// Every published guide, by section. The home page and /best-of/ are built from this
// list, so a new page only needs one entry here (plus nav.ts if it belongs in the menu).
export interface Guide { title: string; description: string; badge: string; url: string }
export interface GuideSection { name: string; id: string; guides: Guide[] }

export const GUIDE_SECTIONS: GuideSection[] = [
  {
    name: 'Best Mattresses',
    id: 'best-mattresses',
    guides: [
      { title: 'Top Rated Mattresses of 2026', description: 'Eight mattresses ranked on materials, firmness, trial length, warranty and owner reviews, with a pick for every sleeper and budget.', badge: '#1 Guide', url: '/top-rated-mattresses/' },
      { title: 'Best Mattress for Back Pain', description: 'Medium-firm and zoned-support mattresses that keep the spine neutral, and what the research says about firmness and back pain.', badge: "Buyer's Guide", url: '/best-mattress-for-back-pain/' },
      { title: 'Best Firm Mattress', description: 'Seven firm and extra-firm mattresses compared by feel, build and trial, with a plain guide to who should and should not buy one.', badge: "Buyer's Guide", url: '/best-firm-mattress/' },
      { title: 'Best Mattress for Heavy People', description: 'Seven strong beds compared by listed weight limit, firmness and coils, with frame advice and what size to buy.', badge: "Buyer's Guide", url: '/best-mattress-for-heavy-people/' },
      { title: 'Best Pillow Top Mattress', description: 'Seven pillow top and euro top beds from plush to firm, plus how to slow down the dips they are known for.', badge: "Buyer's Guide", url: '/best-pillow-top-mattress/' },
      { title: 'Best King Size Mattress', description: 'Seven kings compared for two sleepers: firmness, movement, edge support, trial and how each one gets into the bedroom.', badge: "Buyer's Guide", url: '/best-king-size-mattress/' },
      { title: 'Best Queen Size Mattress', description: 'Seven queens compared by feel, layers, motion and trial, with advice on making 30 inches each work for two.', badge: "Buyer's Guide", url: '/best-queen-size-mattress/' },
      { title: 'Best Hybrid Mattress', description: 'Eight foam-and-coil beds compared by feel, zoning and trial, with plain advice on coils and firmness.', badge: "Buyer's Guide", url: '/best-hybrid-mattress/' },
      { title: 'Best Mattress for Stomach Sleepers', description: 'Seven firmer beds matched to body weight, plus the right pillow and what research says about sleeping face down.', badge: "Buyer's Guide", url: '/best-mattress-for-stomach-sleepers/' },
      { title: 'Best Twin Mattress', description: 'Eight twins for kids, bunk beds, trundles, guests and adults, with the thickness each one needs.', badge: "Buyer's Guide", url: '/best-twin-mattress/' },
      { title: 'Best Memory Foam Mattress', description: 'Eight all-foam beds from plush to firm, with straight answers on heat, smell, density and who should skip foam.', badge: "Buyer's Guide", url: '/best-memory-foam-mattress/' },
      { title: 'Best RV Mattress', description: 'Eight short queen, RV king and bunk mattresses, and how to measure a camper bed before you order.', badge: "Buyer's Guide", url: '/best-rv-mattress/' },
      { title: 'Best Cooling Mattress', description: 'Seven beds for hot sleepers compared by how they let heat out, with an honest look at what sleep trials found.', badge: "Buyer's Guide", url: '/best-cooling-mattress/' },
      { title: 'Best Mattress for Seniors', description: 'Seven mattresses chosen for edge support, easy turning and manageable delivery, plus how to find the right bed height.', badge: "Buyer's Guide", url: '/best-mattress-for-seniors/' },
      { title: 'Best Mattress for Side Sleepers', description: 'Softer, pressure-relieving mattresses that let the shoulder and hip sink in, matched to body weight.', badge: "Buyer's Guide", url: '/best-mattress-for-side-sleepers/' },
    ],
  },
  {
    name: 'Best Toppers, Pillows and Bases',
    id: 'best-toppers-and-bases',
    guides: [
      { title: 'Best Mattress Topper', description: 'Seven toppers in foam, latex, wool and fiber, matched to beds that are too hard, too soft or too warm.', badge: "Buyer's Guide", url: '/best-mattress-topper/' },
      { title: 'Best Mattress Topper for Back Pain', description: 'Six toppers matched to a bed that is too soft, too firm or worn on top, with the firmness, material and thickness that suit each sleep position.', badge: "Buyer's Guide", url: '/best-mattress-topper-for-back-pain/' },
      { title: 'Best Mattress Topper for Side Sleepers', description: 'Six soft toppers for sore shoulders and hips, matched to how firm your bed is, your body weight and whether you sleep hot.', badge: "Buyer's Guide", url: '/best-mattress-topper-for-side-sleepers/' },
      { title: 'Best Pillow for Side Sleepers', description: 'Seven pillows compared by height, fill and shoulder room, with a simple way to measure the loft you need.', badge: "Buyer's Guide", url: '/best-pillow-for-side-sleepers/' },
      { title: 'Best Body Pillow', description: 'Eight straight, U, C and S-shaped body pillows compared by fill and size, and how to use one.', badge: "Buyer's Guide", url: '/best-body-pillow/' },
      { title: 'Best Pillow for Stomach Sleepers', description: 'Seven thin and soft pillows compared by height and filling, and when to sleep without one.', badge: "Buyer's Guide", url: '/best-pillow-for-stomach-sleepers/' },
      { title: 'Best Pillow for Back Sleepers', description: 'Seven medium-height pillows for sleeping on your back, with a two-minute test to check the one you have.', badge: "Buyer's Guide", url: '/best-pillow-for-back-sleepers/' },
      { title: 'Best Pillow for Neck Pain', description: 'Seven pillows matched to how you sleep, what pillow trials found, and the signs that mean you should see a doctor.', badge: "Buyer's Guide", url: '/best-pillow-for-neck-pain/' },
      { title: 'Best Bed Sheets', description: 'Seven sheet sets in cotton, bamboo rayon, linen, flannel and more, with pocket depths and a plain guide to thread count.', badge: "Buyer's Guide", url: '/best-bed-sheets/' },
      { title: 'Best Weighted Blankets', description: 'Eight adult weighted blankets by weight, size and warmth, with sizing help and what studies show.', badge: "Buyer's Guide", url: '/best-weighted-blankets/' },
      { title: 'Best Heated Mattress Pad', description: 'Eight heated pads with dual control, foot zones, Wi-Fi or warm water, plus safety rules.', badge: "Buyer's Guide", url: '/best-heated-mattress-pad/' },
      { title: 'Best Adjustable Beds', description: 'Six powered bases compared on lift angles, presets, weight limits and warranty, with picks for couples, seniors and back support.', badge: "Buyer's Guide", url: '/best-adjustable-beds/' },
    ],
  },
  {
    name: 'Mattress Buying Guides',
    id: 'buying-guides',
    guides: [
      { title: 'Mattress Sizes and Dimensions', description: 'Every US mattress size in inches and centimeters, the room each one needs, and which size fits couples, kids and small bedrooms.', badge: 'Size Chart', url: '/mattress-sizes/' },
      { title: 'How Much Does a Mattress Cost?', description: 'Typical queen prices by type, from $300 foam to $2,500+ latex, what drives the price, and how to pay less.', badge: 'Cost Guide', url: '/how-much-does-a-mattress-cost/' },
    ],
  },
  {
    name: 'Mattress Firmness and Pain',
    id: 'firmness-and-pain',
    guides: [
      { title: "Can a Mattress Cause Back Pain?", description: "Yes. A mattress that sags, is too soft or too firm for your body can contribute to back pain. Learn the 7 signs, quick fixes and when to replace it.", badge: "Explainer", url: '/can-a-mattress-cause-back-pain/' },
      { title: "Firm vs Medium-Firm Mattress", description: "Medium-firm suits most sleepers and beat firm for chronic low back pain in a Lancet trial. Firm is better for stomach sleepers and people over 230 pounds.", badge: "Comparison", url: '/firm-vs-medium-firm-mattress/' },
      { title: "Soft vs Firm Mattress", description: "Side sleepers usually need soft to medium (3 to 6 out of 10), stomach sleepers firm (6 to 8), back sleepers medium-firm. How to choose by position and weight.", badge: "Comparison", url: '/soft-vs-firm-mattress/' },
      { title: "Mattress Firmness Scale", description: "Most mattresses rate 4 to 7 on the 1 to 10 firmness scale, and medium-firm (6 to 7) suits most sleepers. See the right firmness by position, weight and type.", badge: "Explainer", url: '/mattress-firmness-scale/' },
      { title: "Mattress for Hip Pain", description: "Side sleepers with hip pain usually do best on a medium-soft to medium mattress (4 to 6 out of 10) with a thick comfort layer. What helps and what to avoid.", badge: "Buying Guide", url: '/mattress-for-hip-pain/' },
      { title: "Mattress for Shoulder Pain", description: "For shoulder pain, most side sleepers need a soft to medium mattress (about 3 to 6 out of 10) that lets the shoulder sink in. Firmness, types and fixes.", badge: "Buying Guide", url: '/mattress-for-shoulder-pain/' },
    ],
  },
  {
    name: 'Mattress Types Compared',
    id: 'mattress-types',
    guides: [
      { title: "What Is a Hybrid Mattress?", description: "A hybrid mattress puts foam or latex comfort layers over pocketed coils. It suits side, heavier and hot sleepers; a queen costs about $800 to $2,500.", badge: "Explainer", url: '/what-is-a-hybrid-mattress/' },
      { title: "Memory Foam vs Hybrid", description: "Memory foam vs hybrid: a hybrid suits most side, heavier and hot sleepers; all-foam wins on price ($200-1,200 queen) and motion isolation for couples.", badge: "Comparison", url: '/memory-foam-vs-hybrid-mattress/' },
      { title: "Latex vs Memory Foam", description: "Latex vs memory foam: latex is bouncier, cooler and longer-lasting ($1,200-3,000+ queen); memory foam hugs closer and costs less. Here is who should buy each.", badge: "Comparison", url: '/latex-vs-memory-foam-mattress/' },
      { title: "Pillow Top Mattress", description: "A pillow top adds 2 to 4 inches of plush padding sewn on top of the mattress. It suits side sleepers and lighter people but can compress sooner. Pros and cons.", badge: "Explainer", url: '/pillow-top-mattress/' },
      { title: "Mattress in a Box", description: "A mattress in a box is a foam or hybrid bed shipped compressed. Good ones match store beds for less: most good queens cost $700-1,500 with 100+ night trials.", badge: "Buying Guide", url: '/mattress-in-a-box/' },
    ],
  },
  {
    name: 'Mattress Sizes',
    id: 'sizes',
    guides: [
      { title: "Twin vs Twin XL", description: "A twin is 38 by 75 inches and a twin XL is 38 by 80: same width, 5 inches longer. Pick a twin XL for teens, dorms and anyone taller than about 5 feet 10.", badge: "Size Guide", url: '/twin-vs-twin-xl/' },
      { title: "California King vs King", description: "A king is 76 by 80 inches and a California king is 72 by 84. The king is 4 inches wider; the Cal king is 4 inches longer. Pick by height and room shape.", badge: "Comparison", url: '/california-king-vs-king/' },
      { title: "Queen Size Bed Dimensions", description: "A queen is 60 by 80 inches (152 x 203 cm): 30 inches per person for two. Queen vs full and king, room size, frames, sheets and the Olympic and split queens.", badge: "Size Guide", url: '/queen-size-bed-dimensions/' },
      { title: "King Size Bed Dimensions", description: "A king is 76 by 80 inches (193 x 203 cm), giving two sleepers 38 inches each. King vs queen and California king, split kings, room size, frames and sheets.", badge: "Size Guide", url: '/king-size-bed-dimensions/' },
      { title: "Full Size Bed Dimensions", description: "A full (double) is 54 by 75 inches (137 x 191 cm): roomy for one adult, tight for two. Full vs twin and queen, full XL, room size, frames and sheets.", badge: "Size Guide", url: '/full-size-bed-dimensions/' },
      { title: "Twin Bed Dimensions", description: "A twin is 38 by 75 inches (97 x 191 cm), the usual first bed after a crib. Twin vs twin XL and full, bunk bed thickness rules, room size, frames and sheets.", badge: "Size Guide", url: '/twin-bed-dimensions/' },
    ],
  },
  {
    name: 'Mattress Care and Accessories',
    id: 'care',
    guides: [
      { title: "How Long Does a Mattress Last?", description: "Most mattresses last 7 to 10 years. Latex can reach 15, while budget foam may last only 3 to 5. See lifespans by type, signs to replace and how to make it last.", badge: "Explainer", url: '/how-long-does-a-mattress-last/' },
      { title: "How to Fix a Sagging Mattress", description: "Check the base, rotate the mattress, add plywood or a firm topper, and file a warranty claim if the dip is deep. Past about 1.5 inches, replacement is best.", badge: "How-To", url: '/how-to-fix-a-sagging-mattress/' },
      { title: "How to Clean a Mattress", description: "To clean a mattress, vacuum it, blot stains with mild soap or enzyme cleaner, leave baking soda on for 4+ hours, then let it dry fully before making the bed.", badge: "How-To", url: '/how-to-clean-a-mattress/' },
      { title: "Do Mattress Toppers Work?", description: "Yes, for comfort: a 2 to 3 inch topper can soften a firm bed and ease pressure points. No topper fixes sagging or a worn-out mattress. Here's how to choose one.", badge: "Explainer", url: '/do-mattress-toppers-work/' },
      { title: "Mattress Pad vs Topper", description: "A topper (2 to 4 inches) changes how firm your bed feels; a pad (under 2 inches) adds light softness and washable protection. Which one you need, and when neither helps.", badge: "Comparison", url: '/mattress-pad-vs-topper/' },
      { title: "Do You Need a Mattress Protector?", description: "Yes for most people: a $30 to $100 mattress protector blocks spills, sweat and allergens and helps keep your warranty valid. See the types and how to choose.", badge: "Explainer", url: '/do-you-need-a-mattress-protector/' },
      { title: "Do You Need a Box Spring?", description: "Most foam and hybrid mattresses do not need a box spring: any solid or slatted base with gaps under about 3 inches works. Traditional innersprings may need one.", badge: "Explainer", url: '/do-you-need-a-box-spring/' },
      { title: "When to Buy a Mattress", description: "The best time to buy a mattress is a holiday sale: Presidents Day, Memorial Day, July 4, Labor Day or Black Friday. See the calendar and what a good price is.", badge: "Buying Guide", url: '/when-to-buy-a-mattress/' },
      { title: "Bed Bugs in a Mattress", description: "Signs of bed bugs in a mattress, what the bites look like, and how to get rid of them: high-heat washing, vacuuming, steaming, encasements and professional treatment.", badge: "How-To", url: '/bed-bugs-in-mattress/' },
    ],
  },
  {
    name: 'Beds, Bases and Alternatives',
    id: 'beds-and-bases',
    guides: [
      { title: "Adjustable Bed", description: "A motorized base that raises the head and feet of your mattress. A queen costs about $300 to $3,000. Positions, split kings and which mattresses work.", badge: "Explainer", url: '/adjustable-bed/' },
      { title: "Murphy Bed", description: "A bed that folds into a wall cabinet. Types, twin to queen sizes, costs from about $1,000 to $5,000+, safe installation and which mattresses fit.", badge: "Explainer", url: '/murphy-bed/' },
      { title: "Futon Mattress", description: "A full futon mattress is 54 by 75 inches. Choose 8 to 10 inches with a foam or innerspring core for nightly sleep. Sizes, fills, frames and care.", badge: "Buying Guide", url: '/futon-mattress/' },
      { title: "Air Mattress", description: "Good for guests for a few nights, not for every night. Sizes, why air mattresses lose air, how to fix leaks and how to make one comfortable.", badge: "Buying Guide", url: '/air-mattress/' },
    ],
  },
];

export const ALL_GUIDES = GUIDE_SECTIONS.flatMap((s) => s.guides);
