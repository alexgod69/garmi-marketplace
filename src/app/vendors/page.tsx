import { MOCK_VENDORS } from '@/lib/data';
import { VendorCard } from '@/components/customer/VendorCard';

export default function VendorsPage() {
  const vendors = MOCK_VENDORS.filter((v) => v.status === 'approved');

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold text-slate-900 mb-2">All Vendors</h1>
      <p className="text-slate-500 mb-10">{vendors.length} verified small businesses on GarmiBazaar</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {vendors.map((v) => <VendorCard key={v.id} vendor={v} />)}
      </div>
    </div>
  );
}
