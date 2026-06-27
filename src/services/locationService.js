import axios from 'axios';

const locationApi = axios.create({
  baseURL: 'https://provinces.open-api.vn/api',
  timeout: 10000,
});

export async function getProvinces() {
  const response = await locationApi.get('/', {
    params: {
      depth: 1,
    },
  });

  return response.data.map((province) => ({
    code: province.code,
    name: province.name,
  }));
}

export async function getWardsByProvince(provinceCode) {
  if (!provinceCode) return [];

  const response = await locationApi.get(`/p/${provinceCode}`, {
    params: {
      depth: 3,
    },
  });

  return response.data.districts.flatMap((district) =>
    district.wards.map((ward) => ({
      code: ward.code,
      name: ward.name,
      districtName: district.name,
    })),
  );
}
