const fetchData = async (route, method = "GET", data = null) => {
  const token = get_property_from_storage("user", "token");

  const config = {
    method,
    headers: {},
  };

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  if (data && method !== "GET") {
    config.headers["Content-Type"] = "application/json";
    config.body = JSON.stringify(sanitizeObject(data));
  }

  const response = await fetch(`/paperify${route}`, config);

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  return response.json();
};

function set_property_to_storage(obj_name, data) {
  window.sessionStorage.setItem(obj_name, JSON.stringify(data));
}

function get_property_from_storage(obj_name, att_name) {
  let obj = window.sessionStorage.getItem(obj_name);

  if (obj == null) {
    return "";
  }

  let obj_parse = JSON.parse(obj);

  if (att_name == undefined) {
    return obj_parse;
  }

  let split_att = att_name.split(".");

  att_name = split_att[0];

  obj_parse = obj_parse[att_name];

  for (let i = 1; i < split_att.length && obj_parse != undefined; i++) {
    att_name = split_att[i];

    obj_parse = obj_parse[att_name];
  }

  if (obj_parse == undefined) {
    return "";
  }

  return obj_parse;
}

function sanitizeObject(obj) {
  const clean = {};

  for (const key in obj) {
    if (typeof obj[key] === "string") {
      clean[key] = obj[key].replace(/[<>]/g, "").trim();
    } else {
      clean[key] = obj[key];
    }
  }

  return clean;
}

window.fetchData = fetchData;
