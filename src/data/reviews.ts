// Structured reviews for pick cards, keyed by product id (the same ids as the
// guides' PRODUCTS arrays and product-asins.json). PickReview.astro renders them in
// the Good Housekeeping order: "Choose this for...", "What you're getting (and what
// you're giving up)", "Why it stands out", "What owners say", then a specs strip.
//
// Rules: we do not test mattresses in-house, so "What owners say" summarises
// patterns in owner reviews and never quotes or counts testers. Specs come from the
// brand's own listing (checked against the Amazon Creators API, Dec 8 2026); a spec
// we could not confirm is left out rather than guessed.
export interface Review {
  chooseTitle: string;
  choose: string[];
  getting: string[];
  standsOutTitle: string;
  standsOut: string[];
  owners: string[];
  specs: [string, string][];
}

export const REVIEWS: Record<string, Review> = {
  'nectar-classic': {
    chooseTitle: 'Choose this for the lowest-risk purchase',
    choose: [
      'If you want one mattress that suits most people and gives you the longest possible time to change your mind, this is it. Nectar sells the Classic with a 365-night home trial and what it calls a Forever Warranty, which is about as much protection as anyone offers at this price.',
      'That matters more than any spec. No review, ours included, can tell you exactly how a mattress will feel on your body. A full year to decide takes most of the risk out of buying online.',
    ],
    getting: [
      'You get a 12-inch all-foam bed: a contouring memory foam layer over a firmer support foam, under a breathable cover. Nectar now describes the feel as firm with a touch of comfort; most owners put it around medium-firm, about 6 to 7 out of 10. That suits back sleepers, average-weight stomach sleepers and people with lower back pain.',
      'What you give up is the usual memory foam trade-off. It sleeps warmer than a hybrid, the slow response can feel like sinking if you change position a lot, and the edges give more than coil edges when you sit on them.',
    ],
    standsOutTitle: 'Why it stands out from other memory foam beds',
    standsOut: [
      'Plenty of memory foam mattresses feel similar. Few back the purchase this well. The combination of a year-long trial, a lifetime warranty and a mid-range price is the reason it ranks first, ahead of beds with fancier materials.',
      'It also isolates motion very well, so it is a safe choice for couples where one person gets up early or moves a lot.',
    ],
    owners: [
      'Across large numbers of owner reviews, the most common praise is for support under the lower back and for how little a partner\'s movement carries across the bed. The most common complaints are heat on warm nights and a firmer feel than some buyers expected, especially lighter side sleepers.',
      'Owners who were unsure in the first few weeks often say the foam softened slightly and felt better after about a month, which is normal for a new foam mattress.',
    ],
    specs: [
      ['Mattress type', 'Memory foam'],
      ['Firmness', 'Firm, per Nectar (owners: medium-firm)'],
      ['Height', '12 in.'],
      ['Trial period', '365 nights'],
      ['Warranty', 'Forever Warranty'],
    ],
  },
  'helix-midnight': {
    chooseTitle: 'Choose this if you sleep on your side',
    choose: [
      'Helix built its name on matching mattresses to sleep positions, and the Midnight is the model it designs for side sleepers. If your shoulder or hip aches on a firm bed, this is where we would start.',
      'It is a hybrid: foam on top so the shoulder and hip can sink in, and individually wrapped coils underneath so the waist stays supported and the spine stays straight.',
    ],
    getting: [
      'Helix rates the Midnight 6 out of 10 for firmness, which it calls medium. The foam layers relieve pressure at the shoulder and hip, a pillow-top knit cover adds cushioning, and a reinforced coil perimeter firms up the edges. Helix says it is GREENGUARD Gold certified, fiberglass-free and made with CertiPUR-US certified foams in its Arizona facility.',
      'What you give up: stomach sleepers can find the hips sink too far, the trial is shorter than Nectar\'s year, and like any hybrid it is heavy to move.',
    ],
    standsOutTitle: 'Why it stands out from other hybrids',
    standsOut: [
      'Most hybrids aim at the average sleeper and land around medium-firm, which is often too firm at the shoulder for side sleepers. The Midnight is deliberately softer on top while keeping coil support underneath, so it fixes the problem side sleepers most often report.',
      'Coils also let air move through the bed, so it sleeps cooler than an all-foam mattress with a similar feel.',
    ],
    owners: [
      'Side sleepers make up most of the positive owner reviews, and the recurring theme is less shoulder and hip pain within the first weeks. Owners also mention that it is easy to change position on, thanks to the coils.',
      'The complaints come mostly from stomach sleepers and heavier people who wanted firmer support. Helix sells firmer models for them, and a Midnight Luxe with zoned coils for side sleepers who want even more cushioning.',
    ],
    specs: [
      ['Mattress type', 'Hybrid'],
      ['Firmness', 'Medium (6/10, per Helix)'],
      ['Best for', 'Side and combination sleepers'],
      ['Certifications', 'CertiPUR-US, GREENGUARD Gold'],
    ],
  },
  'purple-mattress': {
    chooseTitle: 'Choose this if you sleep hot',
    choose: [
      'Purple skips memory foam on top. Instead it uses its own elastic polymer grid, the GelFlex Grid, a layer of hollow columns that hold firm under light pressure and buckle under the shoulder and hip. Because the grid is mostly open air, heat escapes, which is why Purple is one of the most common recommendations for hot sleepers.',
      'It is also responsive, so you never feel stuck in it, which suits people who change position during the night.',
    ],
    getting: [
      'The original Purple Mattress is 9.25 inches tall, with 2 inches of GelFlex Grid over support foam and edge support foam around the sides. Purple calls it medium-firm. Average-weight side sleepers usually find enough give at the shoulder, and back and combination sleepers tend to do well.',
      'What you give up: the grid feel is unusual and some people never get used to it, it is surprisingly heavy for a foam bed, and the bounce means a partner\'s movement carries a little more than on memory foam. Heavier people should look at Purple\'s hybrid models, which add coils.',
    ],
    standsOutTitle: 'Why it feels different from other mattresses',
    standsOut: [
      'Most cooling mattresses add gel or a cool-touch cover to ordinary foam, and the effect fades as the bed warms up. Purple\'s cooling comes from the structure itself: air can move through the grid all night.',
      'The same grid gives pressure relief without the slow sink of memory foam, a combination no other mainstream mattress quite matches.',
    ],
    owners: [
      'Owner reviews split more than for any other pick on this list. Many say it is the first mattress that does not make them overheat, and that the pressure relief is excellent. A smaller group dislikes the feel of the grid, which some describe as strange at first.',
      'That split is the strongest argument for using the trial: you will know within a few weeks which group you are in.',
    ],
    specs: [
      ['Mattress type', 'Polymer grid over foam'],
      ['Firmness', 'Medium-firm, per Purple'],
      ['Height', '9.25 in.'],
      ['Comfort layer', '2 in. GelFlex Grid'],
    ],
  },
  'brooklyn-bedding-signature-hybrid': {
    chooseTitle: 'Choose this to pick your own firmness',
    choose: [
      'The most common reason people dislike a new mattress is firmness, and the Signature Hybrid\'s main strength is that you choose it. Brooklyn Bedding sells the same hybrid in soft, medium and firm.',
      'That means a light side sleeper, an average back sleeper and a heavy stomach sleeper can all buy the same model and each get a bed that suits them.',
    ],
    getting: [
      'You get a 13-inch hybrid (the soft version adds a pillow top) with several foam layers, including gel memory foam, over individually wrapped coils. Brooklyn Bedding makes it in its own Arizona factory and says it is GREENGUARD Gold certified, fiberglass-free and made with CertiPUR-US certified foams. It comes with a 365-night trial.',
      'What you give up: the choice is yours, so pick the wrong firmness and you will be relying on the return policy. Use the firmness guide later in this article before you order.',
    ],
    standsOutTitle: 'Why it is the best value hybrid here',
    standsOut: [
      'Brooklyn Bedding is one of the larger mattress manufacturers in the United States and makes beds for other brands as well as its own. Selling direct from its own factory keeps the price below most premium hybrids with similar materials.',
      'Three firmness options on one model is also rare. Most brands make you switch models, with different materials, to get a firmer or softer feel.',
    ],
    owners: [
      'Owners most often praise the support and edge strength of the coils and say the firmness they chose matched the label. The firm version gets the most positive reviews from heavier and stomach sleepers.',
      'The most common complaint is choosing the wrong firmness, usually a side sleeper who ordered medium or firm. There are also fewer long-term owner reports than for the biggest brands.',
    ],
    specs: [
      ['Mattress type', 'Hybrid'],
      ['Firmness', 'Soft, Medium or Firm'],
      ['Height', '13 in. (Soft: 14 in. pillow top)'],
      ['Trial period', '365 nights'],
      ['Certifications', 'CertiPUR-US, GREENGUARD Gold'],
    ],
  },
  'casper-original': {
    chooseTitle: 'Choose this for zoned support',
    choose: [
      'Zoned support is a simple idea that genuinely helps: the mattress is softer where your shoulders press in and firmer where your hips are heaviest. Casper builds that into the Original, with firmer foam under the hips, waist and lower back.',
      'It suits back sleepers who want firm lower-back support without a hard feel at the shoulders, and couples who sleep in different positions.',
    ],
    getting: [
      'The all-foam Original is 11 inches tall, with breathable open-cell foam on top, and Casper rates it medium-firm. It comes with a 100-night trial and a 10-year limited warranty, and Casper also sells a hybrid version with pocketed coils, which sleeps cooler and has firmer edges.',
      'What you give up: the trial is shorter than Nectar\'s year, it usually costs more than foam beds with similar materials (though it is discounted often), and heavier stomach sleepers will want something firmer.',
    ],
    standsOutTitle: 'Why we pick it over other foam beds',
    standsOut: [
      'Most all-foam mattresses use the same firmness from head to toe. Zoning is the difference here, and it is the most direct design answer to lower back pain for back and combination sleepers.',
      'Casper\'s open-cell foam also breathes better than traditional memory foam, so it sleeps cooler than most all-foam beds.',
    ],
    owners: [
      'Back and combination sleepers make up most of the positive owner reviews, with support under the lower back the most common praise, along with motion isolation for couples.',
      'Complaints center on price, firmness for lighter side sleepers, and edge support on the all-foam version, which the hybrid version addresses.',
    ],
    specs: [
      ['Mattress type', 'Foam (hybrid version available)'],
      ['Firmness', 'Medium-firm, zoned'],
      ['Height', '11 in.'],
      ['Trial period', '100 nights'],
      ['Warranty', '10-year limited'],
    ],
  },
  'tuft-and-needle-original': {
    chooseTitle: 'Choose this if you sleep on your stomach',
    choose: [
      'Lying face down, your hips are the heaviest part of your body, and on a soft mattress they sink and bend the lower back. The Tuft & Needle Original is a supportive foam bed that keeps them up.',
      'It is deliberately simple, comes from one of the original mattress-in-a-box brands, and is usually one of the lower-priced name-brand mattresses.',
    ],
    getting: [
      'You get an all-foam mattress built around T&N Adaptive foam, an open-cell foam infused with cooling gel and graphite that springs back faster than memory foam, over a firmer support foam. The current version is sold as medium; it feels more supportive than plush. It comes with a 100-night trial and a 10-year limited warranty, and is CertiPUR-US and GREENGUARD Gold certified.',
      'What you give up: side sleepers, especially lighter ones, often find it too firm at the shoulder, and there is less of the hug some people want from foam.',
    ],
    standsOutTitle: 'Why it suits stomach sleepers better than most foam beds',
    standsOut: [
      'Most foam beds use thick, slow memory foam that lets the hips drop. Tuft & Needle\'s faster, firmer foam holds you on top of the mattress, which keeps the spine straighter face down.',
      'Because the foam is less dense and less clingy than memory foam, it also traps less heat.',
    ],
    owners: [
      'Stomach and back sleepers are the happiest owners, and the most common praise is for support and for good value. Owners also mention that the smell fades within the first couple of weeks, which matches Tuft & Needle\'s own advice to allow two weeks to break in.',
      'The most common complaints come from side sleepers who found it too firm.',
    ],
    specs: [
      ['Mattress type', 'Foam'],
      ['Firmness', 'Medium, per Tuft & Needle'],
      ['Trial period', '100 nights'],
      ['Warranty', '10-year limited'],
      ['Certifications', 'CertiPUR-US, GREENGUARD Gold'],
    ],
  },
  'siena-memory-foam': {
    chooseTitle: 'Choose this for the best mattress under $500',
    choose: [
      'Siena is the budget brand from Resident, the company that also makes Nectar. It is our pick if you want a dependable memory foam mattress for well under the price of a premium bed.',
      'It is a sensible choice for a guest room, a teenager\'s room or a first apartment, and firm enough for back sleepers and average-weight stomach sleepers.',
    ],
    getting: [
      'You get a 12-inch, medium-firm memory foam mattress with five foam layers, a 180-night home trial and a 10-year warranty, which is a lot of backing at this price. Siena says the foams are CertiPUR-US certified and the mattress is fiberglass-free.',
      'What you give up: the foam is simpler than Nectar\'s, it sleeps warm like most memory foam, lighter side sleepers may feel pressure at the shoulder, and people over about 230 pounds usually do better on a hybrid.',
    ],
    standsOutTitle: 'Why it beats other budget foam beds',
    standsOut: [
      'No-name budget foam often comes with a short trial and a warranty from a company you cannot find later. Siena\'s trial and warranty come from a large, established mattress business, which makes those promises more credible.',
    ],
    owners: [
      'Owners most often say it feels like a more expensive mattress than it is, and praise its support for back sleepers. Complaints center on heat and on firmness for lighter side sleepers.',
    ],
    specs: [
      ['Mattress type', 'Memory foam'],
      ['Firmness', 'Medium-firm'],
      ['Height', '12 in.'],
      ['Trial period', '180 nights'],
      ['Warranty', '10 years'],
    ],
  },
  'zinus-green-tea': {
    chooseTitle: 'Choose this for the lowest price',
    choose: [
      'Zinus has sold millions of mattresses on Amazon, and the Green Tea memory foam line is what people buy when budget is the main concern. For a guest room used a few nights a month, a child who will outgrow the bed or a first place on a tight budget, it is hard to beat on price.',
    ],
    getting: [
      'The 12-inch version is the one we would pick for an adult. It is a medium-firm memory foam mattress with zoned pressure relief, infused with green tea extract and charcoal to keep it smelling fresh, under a knitted cover. Zinus says the foams are CertiPUR-US certified, the cover meets OEKO-TEX Standard 100, it is fiberglass-free and the queen has a 10-year limited warranty.',
      'What you give up: budget foams are less dense than premium foams, so they soften and form body impressions sooner. It also sleeps warm and gives heavier people less support. Expect to replace it sooner than a mid-range mattress.',
    ],
    standsOutTitle: 'Why it is the budget pick',
    standsOut: [
      'Zinus sells the Green Tea in thicknesses from 6 to 14 inches and in every size from twin to California king, so it fits bunk beds, daybeds, trundles and main bedrooms alike, at prices few brands come near.',
    ],
    owners: [
      'Owners most often praise the price and comfort for the money. Owner reviews also mention sagging over time more often than for the premium beds on this list, which matches what you would expect from lower-density foam.',
    ],
    specs: [
      ['Mattress type', 'Memory foam'],
      ['Firmness', 'Medium-firm'],
      ['Height', '12 in. (sold 6 to 14 in.)'],
      ['Warranty', '10-year limited (queen)'],
      ['Certifications', 'CertiPUR-US foam, OEKO-TEX cover'],
    ],
  },
};
