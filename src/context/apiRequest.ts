const fetchApi = async (route: String) => {
  try {
    const response = await fetch(`/api${route}`);
    const data = await response.json();

    if (!response.ok || !data.success) {
      console.log(data.message || "Unable to fetch product!");
      return;
    }

    return data;
  } catch (error) {}
};

export default fetchApi;
