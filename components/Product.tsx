import Gallery from "./Gallery";
import { getImageProps } from "next/image";
import builder from "@/public/riven-builder.webp";
import builderMobile from "@/public/riven-builder-mobile.webp";
import forms from "@/public/riven-dashboard.webp";
import formsMobile from "@/public/riven-dashboard-mobile.webp";
import review from "@/public/sahay-review.webp";
import reviewMobile from "@/public/sahay-review-mobile.webp";
import referrals from "@/public/sahay-dashboard.webp";
import referralsMobile from "@/public/sahay-dashboard-mobile.webp";

const captures = {
  riven: {
    primary: {
      desktop: builder,
      mobile: builderMobile,
      title: "Riven form builder",
      alt: "Project inquiry in the editor with a service selector, project brief and launch date",
    },
    dashboard: {
      desktop: forms,
      mobile: formsMobile,
      title: "Riven dashboard",
      alt: "Three forms in the workspace and two responses submitted through the local API",
    },
  },
  sahay: {
    primary: {
      desktop: review,
      mobile: reviewMobile,
      title: "Sahay referral review",
      alt: "Final handoff review showing the selected protocol, urgency and receiving facility before dispatch",
    },
    dashboard: {
      desktop: referrals,
      mobile: referralsMobile,
      title: "Sahay referral dashboard",
      alt: "The origin desk lists one dispatched referral awaiting a response",
    },
  },
};

export default function Product({
  slug,
  dashboard = false,
  compact = false,
}: {
  slug: string;
  dashboard?: boolean;
  compact?: boolean;
}) {
  if (slug !== "riven" && slug !== "sahay") return null;

  const pair = captures[slug];
  const { desktop, mobile, title, alt } = dashboard
    ? pair.dashboard
    : pair.primary;
  const { props: wide } = getImageProps({
    src: desktop,
    loading: compact || dashboard ? "lazy" : "eager",
    fetchPriority: compact || dashboard ? "auto" : "high",
    alt,
    sizes: compact
      ? "(max-width: 1050px) 90vw, (max-width:1440px) 55vw, 820px"
      : "(max-width: 1250px) 90vw, 1080px",
  });
  const { props: phone } = getImageProps({
    src: mobile,
    alt,
    sizes: "(max-width: 440px) 90vw, 400px",
  });
  return (
    <figure className={dashboard ? "dashboard" : slug}>
      <Gallery
        start={dashboard ? 1 : 0}
        slides={[pair.primary, pair.dashboard]}
      >
        <picture>
          <source
            media="(max-width: 760px)"
            srcSet={phone.srcSet}
            sizes={phone.sizes}
            width={phone.width}
            height={phone.height}
          />
          <img {...wide} alt={alt} />
        </picture>
      </Gallery>
      <figcaption>{title} · Local demo data</figcaption>
    </figure>
  );
}
