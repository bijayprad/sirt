import React from "react";

const articles = [
{
    title: "Bachelor Nursing Students’ Perception Towards Oncology Nursing Education and Their Future Intention in Chitwan, Nepal",
    authors: "Laxmi Neupane, Hari Prasad Upadhyay, Manju Pokharel, Sarojini Sharma",
    pdf: "http://www.sirt.edu.np/pdf/3.2.1.pdf",
  },
  {
    title: "Awareness on Child Marriage and its Consequences on Health among Chepang Community, Madi, Chitwan",
    authors: "Madhu Maya Paudel, Kalpana Dura",
    pdf: "http://www.sirt.edu.np/pdf/3.2.2.pdf",
  },
  {
    title: "Knowledge Regarding Breast Cancer among Female Community Health Volunteers of Gorkha District",
    authors: "Sarojini Sharma, Nikita Basnet, Hari Prasad Upadhayay, Laxmi Neupane",
    pdf: "http://www.sirt.edu.np/pdf/3.2.3.pdf",
  },
  {
    title: "Caregivers’ Knowledge Regarding Infection Prevention in Children with Hematological Cancer Attending at Tertiary Cancer Hospital, Nepal",
    authors: "Sushila Koirala, Ashmita Chapagain, Hari Prasad Upadhyay, Laxmi Neupane, Sarojini Sharma",
    pdf: "http://www.sirt.edu.np/pdf/3.2.4.pdf",
  },
  {
    title: "Knowledge Regarding Ovarian Cancer among Female School Teachers of Selected School of Western Nepal",
    authors: "Arju Bhatt, Sarojini Sharma, Laxmi Neupane, Sushila Koirala",
    pdf: "http://www.sirt.edu.np/pdf/3.2.5.pdf",
  },
  {
    title: "Performance Status in Elderly Cancer Patients Attending at Tertiary Cancer Center, Nepal",
    authors: "Sunita Pokhrel, Laxmi Neupane, Sarojini Sharma, Sushila Koirala",
    pdf: "http://www.sirt.edu.np/pdf/3.2.6.pdf",
  },
  {
    title: "The Nexus of Household Modernization and Socio-Economic Connectivity in Nepal: A 20-Year Principal Component and Canonical Correlation Analysis (2001–2021)",
    authors: "Ganga Prasad Sapkota, Mohit Nain",
    pdf: "http://www.sirt.edu.np/pdf/3.2.7.pdf",
  },
  {
    title: "Climate Change and Adaptation Tries of Marginal Communities: A Case of Chepang and Tamang Communities in Nepal",
    authors: "Kabita Khatiwada, Supendra Karki, Sunita Koirala, Diya Ghimire",
    pdf: "http://www.sirt.edu.np/pdf/3.2.8.pdf",
  },
  {
    title: "Climate Change and Its Impact on Agriculture Sector: Evidence from Western Nepal",
    authors: "Sunita Koirala, Kabita Khatiwada, Supendra Karki, Diya Ghimire",
    pdf: "http://www.sirt.edu.np/pdf/3.2.9.pdf",
  },
  {
    title: "Study of Variation of the Sciatic Nerve in Cadavers: A Descriptive Cadaveric Analysis",
    authors: "Umeshwar Prasad Thakur, Pranav Kumar Yadav, Tirtha Narayan Shah, Abdullah Rain, Keshav Raj Bhandari",
    pdf: "http://www.sirt.edu.np/pdf/3.2.10.pdf",
  },
];

export default function Journal() {
  return (
    <div className="max-w-6xl mx-auto p-6">
      <p className="mb-6">
      IJSIRT Nepal is a peered reviewed multidisciplinary journal that is published semiannually and follows a peer-reviewed, open-access format. The journal focuses on a wide range of topics in management, Engineering, General science, biomedical sciences, including original research articles, case reports, images in clinical sciences, short communications, review articles, letter to the editors, and book reviews. Its primary goal is to serve as a robust platform for researchers from Nepal and other developing countries, particularly in the field of multidisciplinary area.
      </p>
      <h2 className="text-3xl font-bold mb-4">
        Volume 3 Issue II
      </h2>
      <p className="mb-6">
        Published Date: 2025/12/08
      </p>

      <h1 className="text-3xl font-bold mb-6"></h1>

      <div className="grid gap-6">
        {articles.map((article, index) => (
          <div key={index} className="p-4 border rounded-lg shadow-sm bg-white">
            <h3 className="text-xl font-semibold mb-2">{article.title}</h3>
            <p className="text-gray-700 mb-2">
              <strong>Authors:</strong> {article.authors}
            </p>
            <a
              href={article.pdf}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              View PDF
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

