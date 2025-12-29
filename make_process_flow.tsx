import React, { useState } from 'react';
import { ChevronDown, ChevronRight, Database, Workflow, Code, Map, Calendar, FileText } from 'lucide-react';

const MakeProcessFlow = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [expandedSections, setExpandedSections] = useState({});

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const cityData = {
    berlin: {
      name: "Berlin",
      apis: [
        { name: "Visit Berlin API", url: "https://www.visitberlin.de/en/event-calendar-berlin", type: "Web Scraping", cost: "Kostenlos", quality: "⭐⭐⭐⭐" },
        { name: "GetYourGuide API", url: "https://www.getyourguide.com", type: "Commercial API", cost: "Provision-basiert", quality: "⭐⭐⭐⭐⭐" },
        { name: "Eventbrite API", url: "https://www.eventbrite.com/platform/api", type: "REST API", cost: "Kostenlos (mit Limits)", quality: "⭐⭐⭐⭐" },
        { name: "Berlin.de Events", url: "https://www.berlin.de/en/events/", type: "Web Scraping", cost: "Kostenlos", quality: "⭐⭐⭐⭐" }
      ],
      categories: ["Museen", "Theater", "Konzerte", "Street Art", "Stadtführungen", "Gastronomie", "Nachtleben"]
    },
    hamburg: {
      name: "Hamburg",
      apis: [
        { name: "Hamburg Tourism API", url: "https://www.hamburg-travel.com", type: "Web Scraping", cost: "Kostenlos", quality: "⭐⭐⭐⭐" },
        { name: "Veranstaltungsdatenbank HH", url: "https://www.mrh.events", type: "Event Database", cost: "API anfragen", quality: "⭐⭐⭐⭐⭐" },
        { name: "GetYourGuide Hamburg", url: "https://www.getyourguide.com", type: "Commercial API", cost: "Provision-basiert", quality: "⭐⭐⭐⭐⭐" },
        { name: "Eventbrite Hamburg", url: "https://www.eventbrite.com", type: "REST API", cost: "Kostenlos", quality: "⭐⭐⭐" }
      ],
      categories: ["Elbphilharmonie", "Hafen", "Musicals", "Kunsthalle", "Reeperbahn", "Alster-Aktivitäten"]
    },
    bremen: {
      name: "Bremen",
      apis: [
        { name: "Bremen Tourism", url: "https://www.bremen.eu/tourism", type: "Web Scraping", cost: "Kostenlos", quality: "⭐⭐⭐" },
        { name: "WFB Bremen Events", url: "https://news.cision.com/wfb-bremen", type: "Web Scraping", cost: "Kostenlos", quality: "⭐⭐⭐⭐" },
        { name: "GetYourGuide Bremen", url: "https://www.getyourguide.com", type: "Commercial API", cost: "Provision-basiert", quality: "⭐⭐⭐⭐" }
      ],
      categories: ["Altstadt", "Freimarkt", "Breminale", "Schlachte", "Museen", "Weser-Aktivitäten"]
    },
    hannover: {
      name: "Hannover",
      apis: [
        { name: "Visit Hannover", url: "https://www.visit-hannover.com", type: "Web Scraping", cost: "Kostenlos", quality: "⭐⭐⭐⭐" },
        { name: "Hannover.de Events", url: "https://www.hannover.de/en/Tourism-Culture", type: "Web Scraping", cost: "Kostenlos", quality: "⭐⭐⭐⭐" },
        { name: "GetYourGuide Hannover", url: "https://www.getyourguide.com", type: "Commercial API", cost: "Provision-basiert", quality: "⭐⭐⭐⭐" }
      ],
      categories: ["Herrenhäuser Gärten", "Maschsee", "Messen", "Neues Rathaus", "Konzerte", "Feuerwerk"]
    }
  };

  const makeWorkflow = [
    {
      step: 1,
      module: "Webhook",
      description: "Empfängt Anfrage mit allen Parametern aus PDF",
      config: {
        method: "POST",
        parameters: [
          "Organisation/Unternehmen",
          "Email",
          "Ort (Stadt: Berlin/Hamburg/Bremen/Hannover)",
          "Datum",
          "Anzahl Teilnehmer",
          "Altersgruppe",
          "Gesamtbudget",
          "Präferenzen an Kulturkategorien",
          "Barrierefreiheit benötigt"
        ]
      }
    },
    {
      step: 2,
      module: "Router",
      description: "Leitet basierend auf Stadt zu entsprechenden API-Abfragen",
      config: {
        routes: ["Berlin", "Hamburg", "Bremen", "Hannover"]
      }
    },
    {
      step: 3,
      module: "HTTP Request (Parallel)",
      description: "Ruft mehrere Event-APIs gleichzeitig ab",
      config: {
        apis: [
          "GetYourGuide API",
          "Eventbrite API",
          "Stadt-spezifische Event-Kalender (Web Scraping)",
          "Google Places API (für Venues)"
        ]
      }
    },
    {
      step: 4,
      module: "Iterator + Filter",
      description: "Durchläuft Events und filtert nach Kriterien",
      config: {
        filters: [
          "Datum == Anfrage-Datum",
          "Preis <= Budget",
          "Kategorie IN Präferenzen",
          "Barrierefreiheit == true (falls benötigt)",
          "Zeitfenster passt (10:30, 13:00, 15:00, 19:30, 22:30)"
        ]
      }
    },
    {
      step: 5,
      module: "Array Aggregator",
      description: "Erstellt 3 verschiedene Szenario-Kombinationen",
      config: {
        logic: "Erstellt optimale Kombinationen aus 5 Events pro Szenario mit unterschiedlichen Schwerpunkten"
      }
    },
    {
      step: 6,
      module: "Google Maps API",
      description: "Holt Verkehrsanbindung für jedes Event",
      config: {
        endpoint: "Directions API",
        parameters: "origin, destination, mode=transit"
      }
    },
    {
      step: 7,
      module: "Google Sheets - Add Rows",
      description: "Schreibt strukturierte Daten in Sheet",
      config: {
        structure: "Header + 3 Szenario-Tabellen"
      }
    },
    {
      step: 8,
      module: "OpenAI/Mistral API",
      description: "Generiert Event-Beschreibungen (3-4 Sätze)",
      config: {
        model: "gpt-4 oder mistral-large",
        prompt: "Siehe AI-Prompt Template"
      }
    },
    {
      step: 9,
      module: "Google Sheets - Update",
      description: "Fügt AI-generierte Beschreibungen ein",
      config: {
        target: "Spalte 'Beschreibung'"
      }
    },
    {
      step: 10,
      module: "Email",
      description: "Sendet Bestätigung mit Link zum Sheet",
      config: {
        to: "Email aus Anfrage",
        subject: "Ihr Kultur-Assistent Tagesplan"
      }
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-100 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-xl shadow-xl p-8 mb-6">
          <h1 className="text-4xl font-bold text-blue-900 mb-4">
            Kultur-Assistent: Vollständige Make Blueprint
          </h1>
          <p className="text-gray-700 text-lg">
            Vollständiger Make-Workflow mit 10 Modulen für automatisierte Kultur-Event-Planung
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg mb-6 overflow-hidden">
          <div className="flex border-b">
            {[
              { id: 'overview', label: 'Übersicht' },
              { id: 'apis', label: 'Datenquellen' },
              { id: 'workflow', label: 'Make Workflow' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 py-4 px-6 font-semibold transition-colors ${
                  activeTab === tab.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-blue-900 mb-4">System-Übersicht</h2>
              
              <div className="bg-blue-50 border-l-4 border-blue-600 p-6 rounded">
                <h3 className="font-bold text-xl mb-2">Projektziel</h3>
                <p className="text-gray-700">
                  Automatisierte Erstellung von 3 Tagesszenarien mit je 5 Events basierend auf Benutzeranfragen.
                  Der Assistent plant einen vollständigen Tag (nach dem Frühstück) mit kulturellen Aktivitäten.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="border rounded-lg p-6">
                  <h3 className="font-bold text-xl mb-4 text-blue-900">Input-Parameter</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li>✓ Organisation/Unternehmen</li>
                    <li>✓ Email</li>
                    <li>✓ Stadt (Berlin/Hamburg/Bremen/Hannover)</li>
                    <li>✓ Datum</li>
                    <li>✓ Anzahl Teilnehmer</li>
                    <li>✓ Altersgruppe</li>
                    <li>✓ Gesamtbudget</li>
                    <li>✓ Kulturkategorien-Präferenzen</li>
                    <li>✓ Barrierefreiheit benötigt</li>
                  </ul>
                </div>

                <div className="border rounded-lg p-6">
                  <h3 className="font-bold text-xl mb-4 text-blue-900">Output-Struktur</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li>→ 3 Szenarios pro Anfrage</li>
                    <li>→ Je 5 Events pro Szenario</li>
                    <li>→ Zeitfenster: 10:30, 13:00, 15:00, 19:30, 22:30</li>
                    <li>→ Event-Details: Beschreibung, Dauer, Kosten</li>
                    <li>→ Verkehrsanbindung (ÖPNV)</li>
                    <li>→ AI-generierte Texte</li>
                    <li>→ Google Sheet Export</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'apis' && (
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-blue-900 mb-4">Datenquellen nach Stadt</h2>
              
              {Object.values(cityData).map(city => (
                <div key={city.name} className="border rounded-lg overflow-hidden">
                  <button
                    onClick={() => toggleSection(city.name)}
                    className="w-full bg-blue-100 hover:bg-blue-200 p-4 flex items-center justify-between transition-colors"
                  >
                    <h3 className="font-bold text-xl text-blue-900 flex items-center gap-2">
                      <Map size={24} />
                      {city.name}
                    </h3>
                    {expandedSections[city.name] ? <ChevronDown /> : <ChevronRight />}
                  </button>
                  
                  {expandedSections[city.name] && (
                    <div className="p-6 space-y-6">
                      <div>
                        <h4 className="font-semibold text-lg mb-3">Verfügbare APIs und Datenquellen:</h4>
                        <div className="space-y-3">
                          {city.apis.map((api, idx) => (
                            <div key={idx} className="bg-gray-50 p-4 rounded-lg">
                              <div className="flex justify-between items-start mb-2">
                                <div>
                                  <h5 className="font-bold text-blue-900">{api.name}</h5>
                                  <p className="text-sm text-gray-600">{api.url}</p>
                                </div>
                                <span className="text-lg">{api.quality}</span>
                              </div>
                              <div className="flex gap-4 text-sm">
                                <span className="bg-blue-100 px-3 py-1 rounded">{api.type}</span>
                                <span className="bg-green-100 px-3 py-1 rounded">{api.cost}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="font-semibold text-lg mb-3">Beliebte Event-Kategorien:</h4>
                        <div className="flex flex-wrap gap-2">
                          {city.categories.map((cat, idx) => (
                            <span key={idx} className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm">
                              {cat}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {activeTab === 'workflow' && (
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-blue-900 mb-4">Make Workflow (10 Schritte)</h2>
              
              <div className="space-y-4">
                {makeWorkflow.map((step) => (
                  <div key={step.step} className="border rounded-lg overflow-hidden">
                    <button
                      onClick={() => toggleSection(`step-${step.step}`)}
                      className="w-full bg-gradient-to-r from-blue-50 to-indigo-50 hover:from-blue-100 hover:to-indigo-100 p-4 flex items-center justify-between transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div className="bg-blue-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold">
                          {step.step}
                        </div>
                        <div className="text-left">
                          <h3 className="font-bold text-lg text-blue-900">{step.module}</h3>
                          <p className="text-sm text-gray-600">{step.description}</p>
                        </div>
                      </div>
                      {expandedSections[`step-${step.step}`] ? <ChevronDown /> : <ChevronRight />}
                    </button>
                    
                    {expandedSections[`step-${step.step}`] && (
                      <div className="p-6 bg-gray-50">
                        <h4 className="font-semibold mb-3">Konfiguration:</h4>
                        <pre className="bg-white p-4 rounded border text-sm overflow-x-auto">
                          {JSON.stringify(step.config, null, 2)}
                        </pre>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MakeProcessFlow;