import { Box, Text } from '@chakra-ui/react';

import InfoPageShell from '@/components/common/InfoPageShell';
import { usePageTitle } from '@/hooks/usePageTitle';
import { PAGE_META } from '@/seo/pageMeta';

const ORDER_SUPPORT_EMAIL = 'support@myhubble.money';
const LAST_UPDATED = 'December 28, 2026';

function Section({ title, children }) {
  return (
    <Box mb="22px">
      <Text as="h2" m="0 0 8px" fontSize="15px" fontWeight={800} letterSpacing="-.01em">
        {title}
      </Text>
      <Text as="div" fontSize="13.5px" color="text2" lineHeight={1.7}>
        {children}
      </Text>
    </Box>
  );
}

export default function TermsPage() {
  usePageTitle(PAGE_META.terms.title, PAGE_META.terms.description);

  return (
    <InfoPageShell title="Terms of Use" subtitle={`Last updated ${LAST_UPDATED}`}>
      <Section title="What Dealo is">
        Dealo (getdealo) is a free tool that suggests the cheapest legitimate way to buy a product — typically a
        discounted Gift Voucher, sometimes combined with a cashback card. For many shops you can buy the voucher on
        Dealo, through our official voucher partner, Hubble. For the rest, Dealo points you to other official voucher
        sellers and stores, and you buy from them directly. Dealo does not sell the products themselves. These terms
        also cover Dealo when you use it inside ChatGPT or Claude.
      </Section>

      <Section title="When you buy a voucher on Dealo">
        <Box as="ul" m={0} pl="18px">
          <li>Hubble takes your payment and sends your voucher code. Your money does not pass through Dealo.</li>
          <li>Dealo earns a small share from Hubble. It adds nothing to your price.</li>
          <li>The shop’s own voucher terms apply, and so do Hubble’s terms. Most vouchers cannot be cancelled or refunded once bought.</li>
          <li>
            If money left your account but no code came, or a code does not work, email Hubble at{' '}
            <Text as="a" href={`mailto:${ORDER_SUPPORT_EMAIL}`} color="brand" fontWeight={700} textDecoration="underline">
              {ORDER_SUPPORT_EMAIL}
            </Text>{' '}
            with the shop name, the amount and your order details. You can also write to us from the Contact page and
            we will help you follow it up.
          </li>
        </Box>
      </Section>

      <Section title="No guarantee of price or availability">
        Prices, discount rates, and voucher availability are checked live at the moment you search, but can change
        by the time you check out — stock, offers, and rates are set by the store or voucher partner, not by us. We
        do our best to show accurate, current information, but we can’t guarantee a price shown on Dealo will still
        be available when you complete the purchase. Inside ChatGPT and Claude, discount rates come from Dealo’s
        catalogue, which is refreshed regularly rather than at the moment you ask; each answer shows the date it was
        last checked.
      </Section>

      <Section title="Your responsibility">
        You’re responsible for reviewing the product, price, and terms on the store’s own page before you pay, and
        for following the voucher partner’s own terms when you redeem a Gift Voucher. When you buy from
        another voucher seller or a store, that purchase is between you and them.
      </Section>

      <Section title="Acceptable use">
        Don’t use Dealo to attempt fraud, to scrape or resell our results at scale, or to interfere with the
        service for other users. We may restrict access if we reasonably believe the service is being misused.
      </Section>

      <Section title="Changes to these terms">
        We may update these terms as Dealo evolves. Continuing to use Dealo after a change means you accept the
        updated terms.
      </Section>

      <Section title="Contact">
        Questions about these terms? Email us at{' '}
        <Text as="a" href="mailto:medhansh@getdealo.in" color="brand" fontWeight={700} textDecoration="underline">
          medhansh@getdealo.in
        </Text>
        .
      </Section>
    </InfoPageShell>
  );
}
