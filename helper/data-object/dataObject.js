function listProvinces(){
    const list_province = [
        {
          "id": 11,
          "name": "ACEH"
        },
        {
          "id": 12,
          "name": "SUMATERA UTARA"
        },
        {
          "id": 13,
          "name": "SUMATERA BARAT"
        },
        {
          "id": 14,
          "name": "RIAU"
        },
        {
          "id": 15,
          "name": "JAMBI"
        },
        {
          "id": 16,
          "name": "SUMATERA SELATAN"
        },
        {
          "id": 17,
          "name": "BENGKULU"
        },
        {
          "id": 18,
          "name": "LAMPUNG"
        },
        {
          "id": 19,
          "name": "KEPULAUAN BANGKA BELITUNG"
        },
        {
          "id": 21,
          "name": "KEPULAUAN RIAU"
        },
        {
          "id": 31,
          "name": "DKI JAKARTA"
        },
        {
          "id": 32,
          "name": "JAWA BARAT"
        },
        {
          "id": 33,
          "name": "JAWA TENGAH"
        },
        {
          "id": 34,
          "name": "DI YOGYAKARTA"
        },
        {
          "id": 35,
          "name": "JAWA TIMUR"
        },
        {
          "id": 36,
          "name": "BANTEN"
        },
        {
          "id": 51,
          "name": "BALI"
        },
        {
          "id": 52,
          "name": "NUSA TENGGARA BARAT"
        },
        {
          "id": 53,
          "name": "NUSA TENGGARA TIMUR"
        },
        {
          "id": 61,
          "name": "KALIMANTAN BARAT"
        },
        {
          "id": 62,
          "name": "KALIMANTAN TENGAH"
        },
        {
          "id": 63,
          "name": "KALIMANTAN SELATAN"
        },
        {
          "id": 64,
          "name": "KALIMANTAN TIMUR"
        },
        {
          "id": 65,
          "name": "KALIMANTAN UTARA"
        },
        {
          "id": 71,
          "name": "SULAWESI UTARA"
        },
        {
          "id": 72,
          "name": "SULAWESI TENGAH"
        },
        {
          "id": 73,
          "name": "SULAWESI SELATAN"
        },
        {
          "id": 74,
          "name": "SULAWESI TENGGARA"
        },
        {
          "id": 75,
          "name": "GORONTALO"
        },
        {
          "id": 76,
          "name": "SULAWESI BARAT"
        },
        {
          "id": 81,
          "name": "MALUKU"
        },
        {
          "id": 82,
          "name": "MALUKU UTARA"
        },
        {
          "id": 91,
          "name": "PAPUA BARAT"
        },
        {
          "id": 94,
          "name": "PAPUA"
        }
      ]

    return list_province
}

function listCities(province_id){
    const aceh = [{"id":1107,"name":"KABUPATEN ACEH BARAT"},{"id":1112,"name":"KABUPATEN ACEH BARAT DAYA"},{"id":1108,"name":"KABUPATEN ACEH BESAR"},{"id":1116,"name":"KABUPATEN ACEH JAYA"},{"id":1103,"name":"KABUPATEN ACEH SELATAN"},{"id":1102,"name":"KABUPATEN ACEH SINGKIL"},{"id":1114,"name":"KABUPATEN ACEH TAMIANG"},{"id":1106,"name":"KABUPATEN ACEH TENGAH"},{"id":1104,"name":"KABUPATEN ACEH TENGGARA"},{"id":1105,"name":"KABUPATEN ACEH TIMUR"}]
    const sumatera_utara = [{"id":1208,"name":"KABUPATEN ASAHAN"},{"id":1219,"name":"KABUPATEN BATU BARA"},{"id":1210,"name":"KABUPATEN DAIRI"},{"id":1212,"name":"KABUPATEN DELI SERDANG"},{"id":1215,"name":"KABUPATEN HUMBANG HASUNDUTAN"},{"id":1211,"name":"KABUPATEN KARO"},{"id":1207,"name":"KABUPATEN LABUHAN BATU"},{"id":1222,"name":"KABUPATEN LABUHAN BATU SELATAN"},{"id":1223,"name":"KABUPATEN LABUHAN BATU UTARA"},{"id":1213,"name":"KABUPATEN LANGKAT"}]
    const dki = [{"id":1,"name":"JAKARTA"},{"id":3101,"name":"KABUPATEN KEPULAUAN SERIBU"},{"id":3174,"name":"KOTA JAKARTA BARAT"},{"id":3173,"name":"KOTA JAKARTA PUSAT"},{"id":3171,"name":"KOTA JAKARTA SELATAN"},{"id":3172,"name":"KOTA JAKARTA TIMUR"},{"id":3175,"name":"KOTA JAKARTA UTARA"}]
    const jabar = [{"id":3204,"name":"KABUPATEN BANDUNG"},{"id":3217,"name":"KABUPATEN BANDUNG BARAT"},{"id":3216,"name":"KABUPATEN BEKASI"},{"id":3201,"name":"KABUPATEN BOGOR"},{"id":3207,"name":"KABUPATEN CIAMIS"},{"id":3203,"name":"KABUPATEN CIANJUR"},{"id":3209,"name":"KABUPATEN CIREBON"},{"id":3205,"name":"KABUPATEN GARUT"},{"id":3212,"name":"KABUPATEN INDRAMAYU"},{"id":3215,"name":"KABUPATEN KARAWANG"}]
    const jateng = [{"id":3304,"name":"KABUPATEN BANJARNEGARA"},{"id":3302,"name":"KABUPATEN BANYUMAS"},{"id":3325,"name":"KABUPATEN BATANG"},{"id":3316,"name":"KABUPATEN BLORA"},{"id":3309,"name":"KABUPATEN BOYOLALI"},{"id":3329,"name":"KABUPATEN BREBES"},{"id":3301,"name":"KABUPATEN CILACAP"},{"id":3321,"name":"KABUPATEN DEMAK"},{"id":3315,"name":"KABUPATEN GROBOGAN"},{"id":3320,"name":"KABUPATEN JEPARA"}]
    const jatim = [{"id":3526,"name":"KABUPATEN BANGKALAN"},{"id":3510,"name":"KABUPATEN BANYUWANGI"},{"id":3505,"name":"KABUPATEN BLITAR"},{"id":3522,"name":"KABUPATEN BOJONEGORO"},{"id":3511,"name":"KABUPATEN BONDOWOSO"},{"id":3525,"name":"KABUPATEN GRESIK"},{"id":3509,"name":"KABUPATEN JEMBER"},{"id":3517,"name":"KABUPATEN JOMBANG"},{"id":3506,"name":"KABUPATEN KEDIRI"},{"id":3524,"name":"KABUPATEN LAMONGAN"}]
    const no_province = [{"id":1,"name":"JAKARTA"},{"id":1107,"name":"KABUPATEN ACEH BARAT"},{"id":1112,"name":"KABUPATEN ACEH BARAT DAYA"},{"id":1108,"name":"KABUPATEN ACEH BESAR"},{"id":1116,"name":"KABUPATEN ACEH JAYA"},{"id":1103,"name":"KABUPATEN ACEH SELATAN"},{"id":1102,"name":"KABUPATEN ACEH SINGKIL"},{"id":1114,"name":"KABUPATEN ACEH TAMIANG"},{"id":1106,"name":"KABUPATEN ACEH TENGAH"},{"id":1104,"name":"KABUPATEN ACEH TENGGARA"}]

    switch (province_id) {
        case 11:
            return aceh
            break;
        case 12:
            return sumatera_utara
            break;
        case 31:
            return dki
            break;
        case 32:
            return jabar
            break;
        case 33:
            return jateng
            break;
        case 35:
            return jatim
            break;
        default:
            return no_province
            break;
    }
}

function listDeliveryCompanies(){
  const list_delivery_companies = [{"id":1,"name":"TIKI"}]
  return list_delivery_companies
}
module.exports = {listProvinces, listCities, listDeliveryCompanies}