'use client';

import { useMemo, useEffect } from 'react';
import { FooterRoot } from './FooterRoot';
import { FooterLogo } from './FooterLogo';
import { FooterSocialLinks } from './FooterSocialLinks';
import { FooterLinkGroup } from './FooterLinkGroup';
import { FooterBottom } from './FooterBottom';
import { socialLinks, supportLinks, companyLinks, footerContent } from '@/data/config/footer';
import { useCategoryNavigation } from '@/hooks/navigation';
import type { NavigationData } from '@/contexts/NavigationContext';
import { useNavigation } from '@/contexts/NavigationContext';

export function StandardFooter() {
  const { navigation: contextNav, isStale, setNavigation, isLoadingFromUnified } = useNavigation();

  const shouldFetch = (!contextNav || isStale()) && !isLoadingFromUnified;
  const { data: categoryNav } = useCategoryNavigation({
    enabled: shouldFetch,
  });

  useEffect(() => {
    if (categoryNav && shouldFetch) {
      const navData: NavigationData = {
        headerNav: categoryNav.headerNav.map((item) => ({
          href: item.href,
          label: item.label,
          category: item.category || '',
        })),
        footerNav: categoryNav.footerNav,
      };
      setNavigation(navData, 'standalone');
    }
  }, [categoryNav, shouldFetch, setNavigation]);

  const shopLinks = useMemo(() => {
    const navData = contextNav || categoryNav;
    return navData?.footerNav || [];
  }, [contextNav, categoryNav]);

  return (
    <FooterRoot>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div>
          <FooterLogo description={footerContent.logo.description} />
          <FooterSocialLinks links={socialLinks} />
        </div>
        <FooterLinkGroup title="Shop" links={shopLinks} />
        <FooterLinkGroup title="Support" links={supportLinks} />
        <FooterLinkGroup title="Company" links={companyLinks} />
      </div>
      <FooterBottom
        copyright={footerContent.bottom.copyright}
        phone={footerContent.bottom.phone}
        availability={footerContent.bottom.availability}
      />
    </FooterRoot>
  );
}
