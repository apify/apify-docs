import Link from '@docusaurus/Link';
import { useThemeConfig } from '@docusaurus/theme-common';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import ThemedImage from '@theme/ThemedImage';
import React from 'react';

const APIFY_URL = 'https://apify.com';
/** Share of the logo's width taken by the icon and the "apify" wordmark; "docs" starts after it. */
const APIFY_PART_WIDTH = '65%';

function LogoThemedImage({ logo, alt, imageClassName }) {
    const sources = {
        light: useBaseUrl(logo.src),
        dark: useBaseUrl(logo.srcDark || logo.src),
    };
    const themedImage = (
        <ThemedImage
            className={logo.className}
            sources={sources}
            height={logo.height}
            width={logo.width}
            alt={alt}
            style={logo.style}
        />
    );
    // Is this extra div really necessary?
    // introduced in https://github.com/facebook/docusaurus/pull/5666
    return imageClassName ? <div className={imageClassName}>{themedImage}</div> : themedImage;
}
export default function Logo(props) {
    const {
        siteConfig: { title },
    } = useDocusaurusContext();
    const {
        navbar: { title: navbarTitle, logo },
    } = useThemeConfig();
    const { imageClassName, titleClassName, ...propsRest } = props;
    const logoLink = useBaseUrl(logo?.href || '/');
    // If visible title is shown, fallback alt text should be
    // an empty string to mark the logo as decorative.
    const fallbackAlt = navbarTitle ? '' : title;
    // Use logo alt text if provided (including empty string),
    // and provide a sensible fallback otherwise.
    const alt = logo?.alt ?? fallbackAlt;
    if (!logo) {
        return (
            <Link to={logoLink} {...propsRest} {...(logo?.target && { target: logo.target })}>
                <b className={titleClassName}>{navbarTitle}</b>
            </Link>
        );
    }
    // The "apify" part of the logo links to apify.com, the "docs" part to the docs homepage.
    // Two links are laid over the image, since links can't be nested.
    const { className, style, ...wrapperRest } = propsRest;
    return (
        <div className={className} style={{ ...style, position: 'relative' }} {...wrapperRest}>
            <LogoThemedImage logo={logo} alt={alt} imageClassName={imageClassName} />
            <a
                href={APIFY_URL}
                aria-label="Apify"
                style={{ position: 'absolute', top: 0, bottom: 0, left: 0, width: APIFY_PART_WIDTH }}
            />
            <Link
                to={logoLink}
                aria-label="Apify documentation"
                {...(logo.target && { target: logo.target })}
                style={{ position: 'absolute', top: 0, bottom: 0, right: 0, left: APIFY_PART_WIDTH }}
            />
        </div>
    );
}
