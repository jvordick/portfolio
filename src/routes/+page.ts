import { csvParse } from 'd3-dsv';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ fetch }) => {
  const response = await fetch('https://docs.google.com/spreadsheets/d/e/2PACX-1vTQQDByUIc-Jh__wkfFUR7vksKYE3qlinw5HAnbP0dytTck79cOiIE1ZNmRac-JC21Gg9b-z8DcvvGJ/pub?output=csv');
  const csvText = await response.text();

  const parsedData = csvParse(csvText, (row) => ({
    ...row,
  }));

//   console.log(parsedData)

  return {
    rows: parsedData
  };
};