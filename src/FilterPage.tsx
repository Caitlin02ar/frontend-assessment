import {useSearchParams, useLoaderData} from 'react-router-dom';
import './index.css';
import type { JSX } from 'react';

export async function loader() {
    const response = await fetch('/data/indonesia_regions.json');
    const data = await response.json();
    return data;
}

function ChevronRight():JSX.Element {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#7d7d7d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-chevron-right-icon lucide-chevron-right"><path d="m9 18 6-6-6-6"/></svg>
    );
} 

export default function FilterPage() {
    const [searchParams, setSearchParams] = useSearchParams();
    const { provinces, regencies, districts } = useLoaderData() as { provinces: any[]; regencies: any[]; districts: any[] };
    const selectedProvince = Number(searchParams.get("province")) || null;
    const selectedRegency = Number(searchParams.get("regency")) || null;
    const selectedDistrict = Number(searchParams.get("district")) || null;

    const resultRegency = regencies.filter((r: any) => r.province_id === selectedProvince);    
    const resultDistrict = districts.filter((d: any) => d.regency_id === selectedRegency);

    const provinceName = provinces.find((p: any) => p.id === selectedProvince)?.name || '';
    const regencyName = regencies.find((r: any) => r.id === selectedRegency)?.name || '';
    const districtName = districts.find((d: any) => d.id === selectedDistrict)?.name || '';

    return (
        <div className="flex min-h-screen">
            {/* sidebar */}
            <div className="w-72 border-r bg-gray-50 p-6">
                <div className='flex items-center gap-2 mb-8'>
                    <div className='w-10 h-10 bg-blue-200 rounded-lg flex items-center justify-center'>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#007bff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-globe-icon lucide-globe"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>
                    </div>
                    <h3 className='font-bold whitespace-nowrap'>Frontend Assessment</h3>
                </div>
                
                <p className='uppercase text-xs text-gray-400 mb-6 tracking-widest font-bold'>
                    Filter Wilayah
                </p>
                {/* provinsi */}
                <div className="mb-4">
                    <label className="uppercase text-xs text-gray-500 font-bold tracking-normal">Provinsi</label>
                    <div className="relative mt-2">
                        <svg
                            className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#7d7d7d"
                            strokeWidth="2">
                            <path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"/><path d="M15 5.764v15"/><path d="M9 3.236v15"/>
                        </svg>
                        <select
                        name="province"
                        className="w-full pl-10 pr-8 py-3 border rounded-xl appearance-none border-[#7d7d7d]"
                        onChange={(e) => setSearchParams({ province: e.target.value })}
                        value={selectedProvince || ""}>
                        <option value="">Pilih provinsi</option>
                        {provinces.map((province: any) => (
                            <option key={province.id} value={province.id}>
                            {province.name}
                            </option>
                        ))}
                        </select>
                        <svg
                        className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap='round'>
                        <path d="m6 9 6 6 6-6"/>
                        </svg>
                    </div>
                </div>
                {/* kabupaten */}
                <div className="mb-4">
                    <label htmlFor="" className='uppercase text-xs text-gray-500 font-bold tracking-normal'>Kota/Kabupaten</label>
                    <div className="relative mt-2">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#7d7d7d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 lucide lucide-building-icon lucide-building"><path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M12 6h.01"/><path d="M16 10h.01"/><path d="M16 14h.01"/><path d="M16 6h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/><path d="M8 6h.01"/><path d="M9 22v-3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3"/><rect x="4" y="2" width="16" height="20" rx="2"/></svg>
                    
                    <select 
                    name="regency" 
                    id="regency" className='w-full pl-10 pr-8 py-3 border rounded-xl appearance-none border-[#7d7d7d]' disabled={!selectedProvince}
                    onChange={(e) => {setSearchParams({province: selectedProvince?.toString() || '', regency: e.target.value});}}
                    value={selectedRegency || ''}>
                        <option value="">Pilih kabupaten</option>
                        {resultRegency.map((regency: any) => (
                            <option key={regency.id} value={regency.id}>
                                {regency.name}
                            </option>
                        ))}
                    </select>
                    <svg
                        className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap='round'>
                        <path d="m6 9 6 6 6-6"/>
                    </svg> 
                    </div>
                </div>
                {/* kecamatan */}
                <div className="mb-4">
                    <label htmlFor="" className='uppercase text-xs text-gray-500 font-bold tracking-normal'>Kecamatan</label>
                    <div className="relative">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#7d7d7d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 lucide lucide-map-pin-icon lucide-map-pin"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/></svg>
                        <select name="district" id="district" className='w-full pl-10 pr-8 py-3 border rounded-xl appearance-none border-[#7d7d7d]' disabled={!selectedRegency}
                        onChange={(e) => {setSearchParams({province: selectedProvince?.toString() || '', regency: selectedRegency?.toString() || '', district: e.target.value});
                    }}
                        value={selectedDistrict || ''}>
                            <option value="">Pilih kecamatan</option>
                            {resultDistrict.map((district: any) => (
                                <option key={district.id} value={district.id}>
                                    {district.name}
                                </option>
                            ))}
                        </select>
                        <svg
                            className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap='round'>
                            <path d="m6 9 6 6 6-6"/>
                        </svg> 
                    </div> 
                </div>
                {/* reset button */}
                <button 
                onClick={() => setSearchParams({})}
                className='mt-12 uppercase w-full border border-blue-500 rounded-xl p-3 bg-blue-50 flex items-center justify-center gap-2 text-gray-600 text-sm font-bold tracking-widest'>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#7d7d7d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-funnel-icon lucide-funnel"><path d="M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z"/></svg>
                    Reset</button>
            </div>
            {/* content */}
            <main className='flex-1 bg-gray-50'>
                <div className="border-b px-8 py-6 mb-8 bg-white">
                    <div className="breadcrumb text-sm text-gray-400 flex items-center gap-2 tracking-normal font-semibold">
                        Indonesia
                        {provinceName && (<><ChevronRight/> <span>{provinceName}</span></>)}
                        {regencyName && (<><ChevronRight/> <span>{regencyName}</span></>)}
                        {districtName && (
                            <>
                            <ChevronRight/>
                            <span className="text-blue-500 font-medium">
                                {districtName}
                            </span>
                            </>
                        )}                    
                    </div>
                </div>
                <div className="text-center mb-16">
                    <p className='uppercase text-xs text-blue-400 tracking-widest mb-2 font-bold'>
                        Provinsi
                    </p>
                    <h1 className='text-6xl font-bold text-black-800'>
                        {provinceName}
                    </h1>
                </div>
                <div className='text-center text-gray-300 text-2xl mb-12'>
                    ↓
                </div>
                <div className="text-center mb-16">
                    <p className='uppercase text-xs text-blue-400 tracking-widest mb-2 font-bold'>
                        Kota/Kabupaten
                    </p>
                    <h1 className='text-5xl font-bold text-gray-800'>
                        {regencyName}
                    </h1>
                </div>
                <div className='text-center text-gray-300 text-2xl mb-12'>
                    ↓
                </div>
                <div className="text-center mb-16">
                    <p className='uppercase text-xs text-blue-400 tracking-widest mb-2 font-bold'>
                        Kecamatan
                    </p>
                    <h1 className='text-4xl font-bold text-gray-800'>
                        {districtName}
                    </h1>
                </div>
            </main>
        </div>
    )
}