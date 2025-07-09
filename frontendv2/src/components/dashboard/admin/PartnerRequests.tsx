import { useEffect, useState } from "react";

interface Partner {
  _id: string;
  institutionName: string;
  contactPerson: string;
  email: string;
  phone: string;
  website: string;
  type: string;
  students?: number;
  programs: string[];
  requestDate?: string;
  proposedPrograms?: string;
}

const PartnerRequests = () => {
  const [partners, setPartners] = useState<Partner[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    fetch(`${import.meta.env.VITE_API_URL}/admin/partners`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch partners");
        return res.json();
      })
      .then((data) => {
        setPartners(data);
        setError(null);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-s2p-dark-plum">Partner Requests</h2>
          <p className="text-gray-600 mt-2">All partnership applications</p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-red-500">{partners.length}</div>
          <div className="text-sm text-gray-600">Total Requests</div>
        </div>
      </div>
      
      {/* Partner Requests */}
      <div className="space-y-6">
        {loading ? (
          <div className="text-center text-gray-500">Loading...</div>
        ) : error ? (
          <div className="text-center text-red-500">{error}</div>
        ) : partners.length === 0 ? (
          <div className="text-center text-gray-500">No partner requests found.</div>
        ) : partners.map((partner) => (
          <div key={partner._id} className="bg-white rounded-2xl p-8 shadow-lg">
            <div className="flex justify-between items-start mb-6">
              <div>
                <div className="flex items-center mb-2">
                  <h3 className="text-2xl font-bold text-s2p-dark-plum mr-4">{partner.institutionName}</h3>
                  <span className="px-3 py-1 rounded-full text-sm font-medium bg-s2p-pale text-s2p-primary">
                    {partner.type}
                  </span>
                </div>
                {partner.requestDate && <p className="text-gray-500 text-sm">Submitted on {partner.requestDate}</p>}
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8 mb-6">
              {/* Contact Information */}
              <div className="space-y-4">
                <div className="border-l-4 border-red-500 pl-4">
                  <h4 className="font-semibold text-s2p-dark-plum">Contact Person</h4>
                  <p className="text-gray-700 font-medium">{partner.contactPerson}</p>
                  <p className="text-gray-600 text-sm">{partner.email}</p>
                  <p className="text-gray-600 text-sm">{partner.phone}</p>
                </div>
                
                <div className="border-l-4 border-red-500 pl-4">
                  <h4 className="font-semibold text-s2p-dark-plum">Website</h4>
                  <a href={`https://${partner.website}`} className="text-blue-600 hover:underline">
                    {partner.website}
                  </a>
                </div>
              </div>
              
              {/* Institution Details */}
              <div className="space-y-4">
                {partner.students && (
                  <div className="border-l-4 border-red-500 pl-4">
                    <h4 className="font-semibold text-s2p-dark-plum">Student Population</h4>
                    <p className="text-gray-700 font-medium">{partner.students.toLocaleString()} students</p>
                  </div>
                )}
                
                <div className="border-l-4 border-red-500 pl-4">
                  <h4 className="font-semibold text-s2p-dark-plum">Programs</h4>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {(Array.isArray(partner.programs) ? partner.programs : []).map((program, index) => (
                      <span key={index} className="bg-s2p-pale text-s2p-primary px-3 py-1 rounded-full text-sm">
                        {program}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            
            {/* Proposed Partnership */}
            {partner.proposedPrograms && (
            <div className="mb-6">
              <h4 className="font-semibold text-s2p-dark-plum mb-2">Proposed Partnership</h4>
              <p className="text-gray-700 bg-gray-50 p-4 rounded-xl">
                {partner.proposedPrograms}
              </p>
            </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default PartnerRequests;
