export type MonthData = {
  month: string;
  // Debts
  wechat: number;
  huabei: number;
  jiebei: number;
  jd: number;
  meituan: number;
  creditCard: number;
  fumin: number;
  haoqi: number;
  // Assets
  cash: number;
  xiaohebao: number;
  // Income
  salary: number;
  subsidy: number;
  providentFund: number;
  bonus: number;
};

export const initialData: MonthData[] = [
  {
    month: "25.8",
    wechat: 0, huabei: 0, jiebei: 0, jd: 0, meituan: 0, creditCard: 0, fumin: 0, haoqi: 0,
    cash: 0, xiaohebao: 0,
    salary: 9133.16, subsidy: 0, providentFund: 0, bonus: 0
  },
  {
    month: "25.9",
    wechat: 0, huabei: 0, jiebei: 0, jd: 0, meituan: 0, creditCard: 0, fumin: 0, haoqi: 0,
    cash: 0, xiaohebao: 0,
    salary: 7477.51, subsidy: 0, providentFund: 0, bonus: 0
  },
  {
    month: "25.10",
    wechat: 0, huabei: 0, jiebei: 0, jd: 0, meituan: 0, creditCard: 0, fumin: 0, haoqi: 0,
    cash: 0, xiaohebao: 0,
    salary: 7557.51, subsidy: 0, providentFund: 0, bonus: 0
  },
  {
    month: "25.11",
    wechat: 0, huabei: 0, jiebei: 0, jd: 0, meituan: 0, creditCard: 0, fumin: 0, haoqi: 0,
    cash: 0, xiaohebao: 0,
    salary: 12900.46, subsidy: 1600, providentFund: 230, bonus: 0
  },
  {
    month: "25.12",
    wechat: 0, huabei: 0, jiebei: 0, jd: 0, meituan: 0, creditCard: 0, fumin: 0, haoqi: 0,
    cash: 0, xiaohebao: 0,
    salary: 14725.11, subsidy: 1600, providentFund: 230, bonus: 0
  },
  {
    month: "26.1",
    wechat: 0, huabei: 0, jiebei: 0, jd: 0, meituan: 0, creditCard: 0, fumin: 0, haoqi: 0,
    cash: 0, xiaohebao: 0,
    salary: 11316.79, subsidy: 1200, providentFund: 230, bonus: 0
  },
  {
    month: "26.2",
    wechat: 2684.5, huabei: 9344.29, jiebei: 2951.21, jd: 7215.06, meituan: 14903.91, creditCard: 55630.13, fumin: 19820.11, haoqi: 1477.01,
    cash: 9121.33, xiaohebao: 3000,
    salary: 12654.9, subsidy: 0, providentFund: 230, bonus: 0
  },
  {
    month: "26.3",
    wechat: 2700.62, huabei: 8096.3, jiebei: 2383.41, jd: 7014.8, meituan: 11196.13, creditCard: 53823.74, fumin: 19679.97, haoqi: 1292.39,
    cash: 8983.28, xiaohebao: 3001.98,
    salary: 0, subsidy: 0, providentFund: 0, bonus: 4500
  },
  {
    month: "26.4",
    wechat: 0, huabei: 0, jiebei: 0, jd: 0, meituan: 0, creditCard: 0, fumin: 0, haoqi: 0,
    cash: 0, xiaohebao: 0,
    salary: 0, subsidy: 0, providentFund: 0, bonus: 0
  },
  {
    month: "26.5",
    wechat: 0, huabei: 0, jiebei: 0, jd: 0, meituan: 0, creditCard: 0, fumin: 0, haoqi: 0,
    cash: 0, xiaohebao: 0,
    salary: 0, subsidy: 0, providentFund: 0, bonus: 0
  },
  {
    month: "26.6",
    wechat: 0, huabei: 0, jiebei: 0, jd: 0, meituan: 0, creditCard: 0, fumin: 0, haoqi: 0,
    cash: 0, xiaohebao: 0,
    salary: 0, subsidy: 0, providentFund: 0, bonus: 4500
  },
  {
    month: "26.7",
    wechat: 0, huabei: 0, jiebei: 0, jd: 0, meituan: 0, creditCard: 0, fumin: 0, haoqi: 0,
    cash: 0, xiaohebao: 0,
    salary: 0, subsidy: 0, providentFund: 0, bonus: 0
  },
  {
    month: "26.8",
    wechat: 0, huabei: 0, jiebei: 0, jd: 0, meituan: 0, creditCard: 0, fumin: 0, haoqi: 0,
    cash: 0, xiaohebao: 0,
    salary: 0, subsidy: 0, providentFund: 0, bonus: 0
  },
  {
    month: "26.9",
    wechat: 0, huabei: 0, jiebei: 0, jd: 0, meituan: 0, creditCard: 0, fumin: 0, haoqi: 0,
    cash: 0, xiaohebao: 0,
    salary: 0, subsidy: 0, providentFund: 0, bonus: 4500
  },
  {
    month: "26.10",
    wechat: 0, huabei: 0, jiebei: 0, jd: 0, meituan: 0, creditCard: 0, fumin: 0, haoqi: 0,
    cash: 0, xiaohebao: 0,
    salary: 0, subsidy: 0, providentFund: 0, bonus: 0
  },
  {
    month: "26.11",
    wechat: 0, huabei: 0, jiebei: 0, jd: 0, meituan: 0, creditCard: 0, fumin: 0, haoqi: 0,
    cash: 0, xiaohebao: 0,
    salary: 0, subsidy: 0, providentFund: 0, bonus: 0
  },
  {
    month: "26.12",
    wechat: 0, huabei: 0, jiebei: 0, jd: 0, meituan: 0, creditCard: 0, fumin: 0, haoqi: 0,
    cash: 0, xiaohebao: 0,
    salary: 0, subsidy: 0, providentFund: 0, bonus: 4500
  }
];

export const calculateTotalDebt = (data: MonthData) => {
  return data.wechat + data.huabei + data.jiebei + data.jd + data.meituan + data.creditCard + data.fumin + data.haoqi;
};

export const calculateTotalAssets = (data: MonthData) => {
  return data.cash + data.xiaohebao;
};

export const calculateTotalIncome = (data: MonthData) => {
  return data.salary + data.subsidy + data.providentFund + data.bonus;
};

export const calculateNetWorth = (data: MonthData) => {
  return calculateTotalAssets(data) - calculateTotalDebt(data);
};

export const isFutureMonth = (monthStr: string) => {
  const [yy, m] = monthStr.split('.').map(Number);
  const now = new Date();
  const currentYy = now.getFullYear() % 100;
  const currentM = now.getMonth() + 1;
  if (yy > currentYy) return true;
  if (yy === currentYy && m > currentM) return true;
  return false;
};
