/**
 * Shared ZCPO Police Station (PS 01 - PS 12) jurisdiction mapping for Zamboanga City's 98 barangays.
 */

export const BARANGAY_STATION_MAP = {
  // PS 01 - Vitali
  'Vitali': 'PS 01',
  'Tagasilay': 'PS 01',
  'Tictapul': 'PS 01',
  'Licomo': 'PS 01',
  'Mangusu': 'PS 01',
  'Sibulao': 'PS 01',
  'Tigbalabag': 'PS 01',
  'Limaong': 'PS 01',
  'Tumitus': 'PS 01',

  // PS 02 - Curuan / Manicahan
  'Curuan': 'PS 02',
  'Manicahan': 'PS 02',
  'Lamisahan': 'PS 02',
  'Cacao': 'PS 02',
  'Calabasa': 'PS 02',
  'Victoria': 'PS 02',
  'Buenavista': 'PS 02',
  'Latuan': 'PS 02',
  'Taguiti': 'PS 02',
  'Lubigan': 'PS 02',

  // PS 03 - Sangali
  'Sangali': 'PS 03',
  'Bolong': 'PS 03',
  'Bunguiao': 'PS 03',
  'Dulian (Upper Bunguiao)': 'PS 03',
  'Panubigan': 'PS 03',
  'Quiniput': 'PS 03',
  'Lapakan': 'PS 03',

  // PS 04 - Culianan
  'Culianan': 'PS 04',
  'Pasobolong': 'PS 04',
  'Mercedes': 'PS 04',
  'Guisao': 'PS 04',
  'Cabaluay': 'PS 04',
  'Talabaan': 'PS 04',
  'Landang Gua': 'PS 04',
  'Landang Laum': 'PS 04',
  'Pangapuyan': 'PS 04',
  'Muti': 'PS 04',
  'Lanzones': 'PS 04',
  'Manalipa': 'PS 04',
  'Pasilmanta': 'PS 04',
  'Tumalutab': 'PS 04',
  'Tigtabon': 'PS 04',

  // PS 05 - Divisoria
  'Divisoria': 'PS 05',
  'Lunzuran': 'PS 05',
  'Putik': 'PS 05',
  'Boalan': 'PS 05',
  'Lumayang': 'PS 05',
  'Dulian (Upper Pasonanca)': 'PS 05',
  'Lumbangan': 'PS 05',
  'Salaan': 'PS 05',
  'Zambowood': 'PS 05',
  'Tolosa': 'PS 05',

  // PS 06 - Tetuan
  'Tetuan': 'PS 06',
  'Canelar': 'PS 06',
  'Guiwan': 'PS 06',
  'Mampang': 'PS 06',
  'Tugbungan': 'PS 06',
  'Kasanyangan': 'PS 06',

  // PS 07 - Sta. Maria
  'Santa Maria': 'PS 07',
  'Sta. Maria': 'PS 07',
  'Pasonanca': 'PS 07',
  'Tumaga': 'PS 07',
  'Cabatangan': 'PS 07',
  'Dita': 'PS 07',
  'Capisan': 'PS 07',

  // PS 08 - Sinunuc
  'Sinunuc': 'PS 08',
  'Sinunoc': 'PS 08',
  'Calarian': 'PS 08',
  'Upper Calarian': 'PS 08',
  'Malagutay': 'PS 08',
  'Maasin': 'PS 08',
  'Pamucutan': 'PS 08',
  'Taluksangay': 'PS 08',

  // PS 09 - Ayala
  'Ayala': 'PS 09',
  'Talisayan': 'PS 09',
  'Recodo': 'PS 09',
  'Cawit': 'PS 09',
  'Tulungatung': 'PS 09',

  // PS 10 - Labuan
  'Labuan': 'PS 10',
  'Sinubung': 'PS 10',
  'Patalon': 'PS 10',
  'Limpapa': 'PS 10',
  'La Paz': 'PS 10',
  'Baluno': 'PS 10',

  // PS 11 - Central / Baliwasan
  'San Jose Gusu': 'PS 11',
  'San Roque': 'PS 11',
  'San Jose Cawa-cawa': 'PS 11',
  'Campo Islam': 'PS 11',
  'Baliwasan': 'PS 11',

  // PS 12 - Zamboanga CPO / Poblacion & Coastal
  'Talon-talon': 'PS 12',
  'Santa Catalina': 'PS 12',
  'Sta. Catalina': 'PS 12',
  'Santa Barbara': 'PS 12',
  'Camino Nuevo': 'PS 12',
  'Santo Niño': 'PS 12',
  'Arena Blanco': 'PS 12',
  'Rio Hondo': 'PS 12',
  'Mariki': 'PS 12',
  'Busay': 'PS 12',
  'Zone 1': 'PS 12',
  'Zone 2': 'PS 12',
  'Zone 3': 'PS 12',
  'Zone 4': 'PS 12',
  'Zone I': 'PS 12',
  'Zone II': 'PS 12',
  'Zone III': 'PS 12',
  'Zone IV': 'PS 12',
  'Barangay Zone I': 'PS 12',
  'Barangay Zone II': 'PS 12',
  'Barangay Zone III': 'PS 12',
  'Barangay Zone IV': 'PS 12',
};

export function getStationForBarangay(brgy) {
  if (!brgy) return 'PS 12';
  const clean = String(brgy).trim();
  if (BARANGAY_STATION_MAP[clean]) return BARANGAY_STATION_MAP[clean];
  const foundKey = Object.keys(BARANGAY_STATION_MAP).find(
    (k) => k.toLowerCase() === clean.toLowerCase()
  );
  return foundKey ? BARANGAY_STATION_MAP[foundKey] : 'PS 12';
}
