import type { Facts } from "./facts";
import { UPDATED } from "./facts";
import type { Policy } from "./types";

export const faq = (f: Facts): Policy => ({
  slug: "faq",
  title: "FAQ",
  updated: UPDATED,
  summary: "Answers to common questions about ordering, delivery, returns and payment.",
  intro: [`Can’t find your answer? E-mail [${f.email}](mailto:${f.email}) or call ${f.phone} (${f.hours}).`],
  sections: [
    {
      id: "ordering",
      title: "Ordering and your account",
      body: [
        "**Do I need an account to shop?** No. You can check out as a guest: we ask for your e-mail, name, phone number (with the country code) and delivery address, and e-mail you a private link to your order. An account is optional and keeps your addresses, wishlist and orders in one place.",
        "**I didn’t get the confirmation e-mail.** Check your spam folder, then sign in and use “Send the link again” on your account page.",
        "**I forgot my password.** Use “Forgot your password?” on the sign-in page. The reset link works once and expires after 1 hour.",
        "**Can I change or cancel my order?** E-mail us as soon as possible with your order number. Before dispatch we can cancel it and refund you in full; after delivery you can use your 14-day right to cancel — see our [Return Policy](/policies/returns).",
        "**When is my order confirmed?** After you pay, we e-mail you that we received your order. We then check availability and e-mail you again to accept it. See section 6 of our [Terms & Conditions](/policies/terms).",
        "**What if an item is not available after I paid?** We tell you by e-mail and refund you in full for that item.",
      ],
    },
    {
      id: "delivery",
      title: "Delivery",
      body: [
        `**Where do you deliver?** We deliver to ${f.countries}. ${f.worldwide ? "The countries we cannot deliver to are listed in our [Shipping Policy](/policies/shipping)." : ""}`,
        `**How much is delivery?** ${f.deliveryPrice} for orders under ${f.freeFrom}; free from ${f.freeFrom}, the same for every country. You see the delivery charge as a separate line before you pay.`,
        "**How long will delivery take?** To the UK, usually 7–10 working days after payment; to other countries it can take longer. This is an estimate; if your delivery is delayed, we will let you know. See our [Shipping Policy](/policies/shipping).",
        "**Do you deliver to Northern Ireland and the Scottish islands?** Yes. We can’t deliver to the Channel Islands, the Isle of Man, BFPO addresses or PO boxes.",
        "**Will I get a tracking number?** Yes — we e-mail it to you when your order is dispatched.",
        "**Where are orders sent from?** We work with fulfilment partners, and your order may be sent from the European Union, for example from Spain. ",
        "**Will I pay customs charges?** Not in the UK or the EU: if a carrier asks for import tax or customs charges, contact us and we will pay them. In other countries your customs may charge import duty and taxes, which you pay yourself.",
        "**My parcel is damaged or missing.** E-mail us with your order number and photos; we will arrange a replacement or refund.",
      ],
    },
    {
      id: "returns",
      title: "Returns and faulty goods",
      body: [
        "**Can I return something if I change my mind?** Yes — tell us within 14 days of delivery and send it back within 14 days after that. Details are in our [Return Policy](/policies/returns).",
        "**Who pays for return postage?** You do if you changed your mind. If an item is faulty or we sent the wrong one, we pay.",
        "**Can I return socks or a mouthguard?** Only unopened. Sports underwear, socks and mouthguards in sealed packaging can’t be returned once unsealed, for hygiene reasons.",
        "**My racket broke — is that a fault?** It depends on the cause. Breaks from impacts with walls, the fence or the floor are not faults. Contact us with photos and we will look at it fairly — see our [Warranty Policy](/policies/warranty).",
      ],
    },
    {
      id: "payment",
      title: "Payment and prices",
      body: [
        "**How can I pay?** By Visa or Mastercard on our payment provider’s secure page. We never see or store your card number.",
        `**Which currency do I pay in?** ${f.currencyText.replace(/ \[Payment Policy\]\(\/policies\/payment\)/, " Payment Policy")} Your bank may add its own fees.`,
        "**Will I pay anything extra?** Not to us: the only addition is the delivery charge shown before you pay. Outside the UK and the EU, your country’s customs may charge import duty and taxes.",
        "**My payment was declined.** You have not been charged. Open the order in your account and choose “Pay now” to try again, or contact your bank.",
      ],
    },
    {
      id: "products",
      title: "Products and sizes",
      body: [
        "**Which sizes are shoes?** EU sizes. Check the brand’s size guide if you are unsure.",
        "**Why can’t I choose some sizes?** Only sizes in stock can be chosen. Stock changes often, so check again later.",
        "**Are the products genuine?** Our products are branded goods sourced from an established European padel supplier. We are not an official or authorised dealer of these brands unless a product page says so.",
      ],
    },
    {
      id: "data",
      title: "Your data and cookies",
      body: [
        "**How do you use my data?** See our [Privacy Policy](/policies/privacy).",
        "**Which cookies do you use?** Only cookies needed for the website to work and to remember your choices — no analytics or advertising cookies. See our [Cookie Policy](/policies/cookies).",
        "**How do I delete my account?** Sign in and open “Delete account”. We confirm by e-mail.",
      ],
    },
  ],
});

export const about = (f: Facts): Policy => ({
  slug: "about",
  title: "About Us",
  updated: UPDATED,
  summary: "Who runs Price Padel.",
  intro: [],
  sections: [
    {
      id: "what",
      title: "What Price Padel is",
      body: [
        "Price Padel is an online shop for padel equipment: rackets, shoes, bags, balls, apparel and accessories for men, women and kids, from the brands players know.",
        "We sell online only and work with fulfilment partners to get your order to you.",
      ],
    },
    {
      id: "who",
      title: "Who runs it",
      body: [
        `Price Padel is a trading name of **${f.company}**, a company registered in England and Wales under number ${f.number}. Registered office: ${f.office}.`,
      ],
    },
    {
      id: "how",
      title: "How we work",
      body: [
        {
          list: [
            "Clear prices: the total before you pay includes the delivery charge, with no hidden fees from us.",
            "Secure payment: card details go only to our payment provider’s page.",
            "Honest availability: we check availability after your order and refund you in full if we cannot supply an item.",
            "Your rights first: you can cancel within 14 days, and our policies never reduce your legal rights.",
          ],
        },
      ],
    },
    {
      id: "contact",
      title: "Get in touch",
      body: [`[${f.email}](mailto:${f.email}) · ${f.phone} · ${f.hours}. See also our [Contact](/contact) page.`],
    },
  ],
});

export const contact = (f: Facts): Policy => ({
  slug: "contact",
  title: "Contact",
  updated: UPDATED,
  summary: "How to reach Price Padel.",
  intro: [],
  sections: [
    {
      id: "support",
      title: "Orders and support",
      body: [
        `E-mail: [${f.email}](mailto:${f.email})`,
        `Phone: ${f.phone}`,
        `Hours: ${f.hours}. We reply to e-mails within 2 working days.`,
        "Please include your order number if your question is about an order.",
      ],
    },
    {
      id: "partners",
      title: "Partnerships",
      body: ["For brand and business enquiries: [partners@pricepadel.com](mailto:partners@pricepadel.com)."],
    },
    {
      id: "company",
      title: "Company details",
      body: [
        `${f.seller}`,
        `Company number: ${f.number} (registered in England and Wales)`,
        `Registered office: ${f.office}`,
        "The registered office is not a shop or a returns address. Returns go to: Unit 18C, Kingsway Buildings, Kingsway, Bridgend Industrial Estate, Bridgend, CF31 3YH — please read our [Return Policy](/policies/returns) first.",
      ],
    },
    {
      id: "complaints",
      title: "Complaints",
      body: [
        "If something has gone wrong, e-mail us with your order number and what happened. We confirm receipt within 2 working days and give you a full answer within 14 days. Our complaints process is described in section 12 of our [Terms & Conditions](/policies/terms).",
      ],
    },
    {
      id: "data-complaint",
      title: "Data protection complaint form",
      body: [
        "Unhappy with how we use your personal data? Tell us here — no account needed — or e-mail us. We confirm receipt within 2 working days and give a full answer within 14 days. You can also complain to the Information Commissioner’s Office at any time: [ico.org.uk/make-a-complaint](https://ico.org.uk/make-a-complaint/).",
        { component: "data-complaint-form" },
      ],
    },
  ],
});
