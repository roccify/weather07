export interface City {
  key: string;
  city: string;
  icao: string;
  lat: number;
  lon: number;
  region: 'europe' | 'americas' | 'asia' | 'oceania';
  usa: boolean;
  url: string;
}

export const cities: City[] = [
  { key: "AMS", city: "Amsterdam", icao: "EHAM", lat: 52.3086, lon: 4.7639, region: "europe", usa: false, url: "https://www.wunderground.com/weather/nl/schiphol/EHAM" },
  { key: "ANK", city: "Ankara", icao: "LTAC", lat: 40.1281, lon: 32.9951, region: "europe", usa: false, url: "https://www.wunderground.com/weather/tr/çubuk/LTAC" },
  { key: "ATL", city: "Atlanta", icao: "KATL", lat: 33.6367, lon: -84.4281, region: "americas", usa: true, url: "https://www.wunderground.com/weather/us/ga/atlanta/KATL" },
  { key: "AUS", city: "Austin", icao: "KAUS", lat: 30.1975, lon: -97.662, region: "americas", usa: true, url: "https://www.wunderground.com/weather/us/tx/austin/KAUS" },
  { key: "BEI", city: "Beijing", icao: "ZBAA", lat: 40.0773, lon: 116.5967, region: "asia", usa: false, url: "https://www.wunderground.com/weather/cn/beijing/ZBAA" },
  { key: "BUE", city: "Buenos Aires", icao: "SAEZ", lat: -34.8222, lon: -58.5358, region: "americas", usa: false, url: "https://www.wunderground.com/weather/ar/ezeiza/SAEZ" },
  { key: "BUS", city: "Busan", icao: "RKPK", lat: 35.1795, lon: 128.938, region: "asia", usa: false, url: "https://www.wunderground.com/weather/kr/busan/RKPK" },
  { key: "CDU", city: "Chengdu", icao: "ZUUU", lat: 30.5583, lon: 103.946, region: "asia", usa: false, url: "https://www.wunderground.com/weather/cn/chengdu/ZUUU" },
  { key: "CHI", city: "Chicago", icao: "KORD", lat: 41.9786, lon: -87.9048, region: "americas", usa: true, url: "https://www.wunderground.com/weather/us/il/chicago/KORD" },
  { key: "CHQ", city: "Chongqing", icao: "ZUCK", lat: 29.7123, lon: 106.6519, region: "asia", usa: false, url: "https://www.wunderground.com/weather/cn/chongqing/ZUCK" },
  { key: "DAL", city: "Dallas", icao: "KDAL", lat: 32.8448, lon: -96.8477, region: "americas", usa: true, url: "https://www.wunderground.com/weather/us/tx/dallas/KDAL" },
  { key: "DEN", city: "Denver", icao: "KBKF", lat: 39.7017, lon: -104.752, region: "americas", usa: true, url: "https://www.wunderground.com/weather/us/co/aurora/KBKF" },
  { key: "HEL", city: "Helsinki", icao: "EFHK", lat: 60.3184, lon: 24.9633, region: "europe", usa: false, url: "https://www.wunderground.com/weather/fi/vantaa/EFHK" },
  { key: "HKG", city: "Hong Kong", icao: "VHHH", lat: 22.3022, lon: 114.1746, region: "asia", usa: false, url: "https://www.weather.gov.hk/en/cis/climat.htm" },
  { key: "HOU", city: "Houston", icao: "KHOU", lat: 29.6453, lon: -95.2768, region: "americas", usa: true, url: "https://www.wunderground.com/weather/us/tx/houston/KHOU" },
  { key: "IST", city: "Istanbul", icao: "LTFM", lat: 41.2749, lon: 28.7321, region: "europe", usa: false, url: "https://www.wunderground.com/weather/LTFM" },
  { key: "JKT", city: "Jakarta", icao: "WIHH", lat: -6.2672, lon: 106.8917, region: "asia", usa: false, url: "https://www.wunderground.com/weather/id/jakarta/WIHH" },
  { key: "KUL", city: "Kuala Lumpur", icao: "WMKK", lat: 2.7456, lon: 101.71, region: "asia", usa: false, url: "https://www.wunderground.com/weather/my/sepang-district/WMKK" },
  { key: "LAX", city: "Los Angeles", icao: "KLAX", lat: 33.9425, lon: -118.408, region: "americas", usa: true, url: "https://www.wunderground.com/weather/us/ca/los-angeles/KLAX" },
  { key: "LCK", city: "Lucknow", icao: "VILK", lat: 26.7606, lon: 80.8893, region: "asia", usa: false, url: "https://www.wunderground.com/weather/in/lucknow/VILK" },
  { key: "LON", city: "London", icao: "EGLC", lat: 51.5053, lon: 0.0553, region: "europe", usa: false, url: "https://www.wunderground.com/weather/gb/london/EGLC" },
  { key: "MAD", city: "Madrid", icao: "LEMD", lat: 40.4934, lon: -3.5722, region: "europe", usa: false, url: "https://www.wunderground.com/weather/es/madrid/LEMD" },
  { key: "MEX", city: "Mexico City", icao: "MMMX", lat: 19.4358, lon: -99.0703, region: "americas", usa: false, url: "https://www.wunderground.com/weather/mx/mexico-city/MMMX" },
  { key: "MIA", city: "Miami", icao: "KMIA", lat: 25.796, lon: -80.2898, region: "americas", usa: true, url: "https://www.wunderground.com/weather/us/fl/miami/KMIA" },
  { key: "MIL", city: "Milan", icao: "LIMC", lat: 45.6306, lon: 8.7281, region: "europe", usa: false, url: "https://www.wunderground.com/weather/it/milan/LIMC" },
  { key: "MOW", city: "Moscow", icao: "UUWW", lat: 55.5915, lon: 37.2615, region: "europe", usa: false, url: "https://www.wunderground.com/weather/ru/moscow/UUWW" },
  { key: "MUC", city: "Munich", icao: "EDDM", lat: 48.3538, lon: 11.7861, region: "europe", usa: false, url: "https://www.wunderground.com/weather/de/munich/EDDM" },
  { key: "NYC", city: "New York", icao: "KLGA", lat: 40.7772, lon: -73.8726, region: "americas", usa: true, url: "https://www.wunderground.com/weather/us/ny/new-york-city/KLGA" },
  { key: "PAR", city: "Paris", icao: "LFPG", lat: 49.009, lon: 2.5541, region: "europe", usa: false, url: "https://www.wunderground.com/weather/fr/paris/LFPG" },
  { key: "PTY", city: "Panama City", icao: "MPMG", lat: 8.9733, lon: -79.5556, region: "americas", usa: false, url: "https://www.wunderground.com/weather/pa/panama-city/MPMG" },
  { key: "SAO", city: "São Paulo", icao: "SBGR", lat: -23.4313, lon: -46.47, region: "americas", usa: false, url: "https://www.wunderground.com/weather/br/guarulhos/SBGR" },
  { key: "SEA", city: "Seattle", icao: "KSEA", lat: 47.4479, lon: -122.3103, region: "americas", usa: true, url: "https://www.wunderground.com/weather/us/wa/seatac/KSEA" },
  { key: "SEL", city: "Seoul", icao: "RKSI", lat: 37.4691, lon: 126.451, region: "asia", usa: false, url: "https://www.wunderground.com/weather/kr/incheon/RKSI" },
  { key: "SFO", city: "San Francisco", icao: "KSFO", lat: 37.6198, lon: -122.3748, region: "americas", usa: true, url: "https://www.wunderground.com/weather/us/ca/san-francisco/KSFO" },
  { key: "SHA", city: "Shanghai", icao: "ZSPD", lat: 31.1434, lon: 121.805, region: "asia", usa: false, url: "https://www.wunderground.com/weather/cn/shanghai/ZSPD" },
  { key: "SHZ", city: "Shenzhen", icao: "ZGSZ", lat: 22.6395, lon: 113.8033, region: "asia", usa: false, url: "https://www.wunderground.com/weather/cn/shenzhen/ZGSZ" },
  { key: "SIN", city: "Singapore", icao: "WSSS", lat: 1.3502, lon: 103.994, region: "asia", usa: false, url: "https://www.wunderground.com/weather/sg/singapore/WSSS" },
  { key: "TAI", city: "Taipei", icao: "RCSS", lat: 25.0672, lon: 121.5528, region: "asia", usa: false, url: "https://www.wunderground.com/weather/tw/taipei/RCSS" },
  { key: "TLV", city: "Tel Aviv", icao: "LLBG", lat: 32.0114, lon: 34.8867, region: "asia", usa: false, url: "https://www.wunderground.com/weather/il/tel-aviv/LLBG" },
  { key: "TOK", city: "Tokyo", icao: "RJTT", lat: 35.5497, lon: 139.787, region: "asia", usa: false, url: "https://www.wunderground.com/weather/jp/tokyo/RJTT" },
  { key: "TOR", city: "Toronto", icao: "CYYZ", lat: 43.6759, lon: -79.6294, region: "americas", usa: false, url: "https://www.wunderground.com/weather/ca/mississauga/CYYZ" },
  { key: "WAW", city: "Warsaw", icao: "EPWA", lat: 52.1657, lon: 20.9671, region: "europe", usa: false, url: "https://www.wunderground.com/weather/pl/warsaw/EPWA" },
  { key: "WLG", city: "Wellington", icao: "NZWN", lat: -41.3268, lon: 174.8069, region: "oceania", usa: false, url: "https://www.wunderground.com/weather/nz/wellington/NZWN" },
  { key: "WUH", city: "Wuhan", icao: "ZHHH", lat: 30.7748, lon: 114.2137, region: "asia", usa: false, url: "https://www.wunderground.com/weather/cn/wuhan/ZHHH" }
];

export const regions = [
  { id: 'all', label: 'All cities', emoji: '🌍' },
  { id: 'europe', label: 'Europe', emoji: '🇪🇺' },
  { id: 'americas', label: 'Americas', emoji: '🌎' },
  { id: 'asia', label: 'Asia', emoji: '🌏' },
  { id: 'oceania', label: 'Oceania', emoji: '🏝️' }
];
