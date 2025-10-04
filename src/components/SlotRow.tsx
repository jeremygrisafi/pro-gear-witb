import AffiliateButton from './ui/AffiliateButton';

interface AffiliateLink {
  id: string;
  merchant: string;
  url: string;
  active: boolean;
}

interface GearItem {
  id: string;
  brand: string;
  model: string;
  specs: any;
  affiliateLinks: AffiliateLink[];
}

interface BagSlot {
  id: string;
  slotName: string;
  gearItem: GearItem;
}

interface SlotRowProps {
  slot: BagSlot;
}

export default function SlotRow({ slot }: SlotRowProps) {
  const getPrimaryAffiliateLink = (affiliateLinks: AffiliateLink[]) => {
    return affiliateLinks.length > 0 ? affiliateLinks[0] : null;
  };

  const formatSpecs = (specs: any) => {
    if (!specs || typeof specs !== 'object') return '';

    const keySpecs = [];
    if (specs.loft) keySpecs.push(`${specs.loft}°`);
    if (specs.shaft) keySpecs.push(specs.shaft);
    if (specs.flex) keySpecs.push(specs.flex);
    if (specs.length) keySpecs.push(`${specs.length}"`);
    if (specs.model) keySpecs.push(specs.model);
    if (specs.compression) keySpecs.push(`${specs.compression} compression`);
    if (specs.cover) keySpecs.push(specs.cover);

    return keySpecs.join(' • ');
  };

  const primaryLink = getPrimaryAffiliateLink(slot.gearItem.affiliateLinks);
  const specs = formatSpecs(slot.gearItem.specs);

  return (
    <tr
      id={slot.slotName.toLowerCase().replace(/[^a-z0-9]/g, '-')}
      className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors duration-150"
    >
      <td className="px-8 py-4 text-sm font-medium text-gray-900 dark:text-gray-100">
        {slot.slotName}
      </td>
      <td className="px-6 py-4">
        <div>
          <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
            {slot.gearItem.brand}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">
            {slot.gearItem.model}
          </div>
        </div>
      </td>
      <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">
        {specs || '—'}
      </td>
      <td className="px-8 py-4 text-right">
        {primaryLink ? (
          <AffiliateButton
            href={primaryLink.url}
            merchant={primaryLink.merchant}
            size="sm"
          >
            Shop {primaryLink.merchant}
          </AffiliateButton>
        ) : (
          <span className="text-xs text-gray-400 dark:text-gray-500">—</span>
        )}
      </td>
    </tr>
  );
}
