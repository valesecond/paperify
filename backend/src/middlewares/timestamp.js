function timestamp(req, res, next) {
  const now = new Date();

  const dtl = new Date(
    now.toLocaleString("en-US", { timeZone: "America/Sao_Paulo" })
  );

  let month = dtl.getMonth() + 1;
  month = month <= 9 ? `0${month}` : month;

  const year = dtl.getFullYear().toString();

  let day = dtl.getDate();
  day = day <= 9 ? `0${day}` : day;

  const date = `${day}/${month}/${year}`;

  let hour = dtl.getHours();
  hour = hour <= 9 ? `0${hour}` : hour;

  let min = dtl.getMinutes();
  min = min <= 9 ? `0${min}` : min;

  let sec = dtl.getSeconds();
  sec = sec <= 9 ? `0${sec}` : sec;

  const time = `${hour}:${min}:${sec}`;

  const timestamp = {
    day,
    month,
    year,
    time,
    date,
    datetime: `${date} ${time}`,
    iso: dtl.toISOString(),
  };

  req.timestamp = timestamp;

  req.body = {
    ...req.body,
    timestamp,
  };

  next();
}

export default timestamp;
