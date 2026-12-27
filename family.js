/* Kuniyil Family: the family's details. This is the only file you edit to change a name or add a photo.
   id    page address, first generation only
   n     official name   s  husband or wife      a  home names: never shown, they only help the search
   yrs   years, for couples who have passed away
   p     photo name: photos/<p>.webp and photos/<p>-m.webp (first generation also <p>-s.webp)
   y     which part of a tall photo to show in the frame: 0 top, 50 middle, 100 bottom
   k     children, eldest first */
const FOUNDERS = { n: 'P.N. Padmanabhan Nair', s: 'P.K. Karthiayani Amma', p: 'founders' };
const FAMILY = [
  { id: 'padmavathi', n: 'P.K. Padmavathi Amma', s: 'P. Raghavan Nair', a: 'Malukutty', p: 'padmavathi', yrs: ['1936 to 2013', '1933 to 2011'], k: [
    { n: 'Rajalakshmi', s: 'Rajagopalan', a: 'Raji', p: 'rajalakshmi', y: 100, k: [
      { n: 'Reju', s: 'Preethi', a: 'Riju Raju', p: 'reju', y: 60, k: [{ n: 'Sriya R. Nair' }, { n: 'Srithik R.' }] },
      { n: 'Rajitha', s: 'Pratheesh', a: 'Rachitha', p: 'rajitha', y: 30, k: [{ n: 'Punnya' }] }] },
    { n: 'Sudhakaran', s: 'Deepa', a: 'Sudha', k: [{ n: 'Gopika S. Nair', s: 'Anurag', p: 'gopika', k: [{ n: 'Adharv' }] }] },
    { n: 'Vijayakrishnan', s: 'Chandini', a: 'Vijayan', p: 'vijayan', k: [{ n: 'Anupama' }] },
    { n: 'Satheesan', s: 'Sangeetha', k: [{ n: 'Aswin' }] }] },
  { id: 'balakrishnan', n: 'P.K. Balakrishnan Nair', s: 'Ambujakshi Amma', a: 'Kuttan', p: 'balakrishnan', k: [
    { n: 'Beena', s: 'Kuttisankaran', a: 'Mukundan', k: [{ n: 'Anjali', s: 'Shijith' }, { n: 'Praveen', s: 'Sreejitha' }] },
    { n: 'Anil Kumar', s: 'Deepa', p: 'anil', y: 60, k: [{ n: 'Harigovind', a: 'Hari Govind' }, { n: 'Nandagopal', a: 'Nanda Gopal' }] }] },
  { id: 'gopalakrishnan', n: 'P.K. Gopalakrishnan', s: 'Baby Amma', a: 'Gopi', p: 'gopalakrishnan', k: [
    { n: 'Jayakrishnan', s: 'Lola', p: 'jayakrishnan', k: [{ n: 'Karthik' }, { n: 'Krishav' }] },
    { n: 'Harikrishnan', s: 'Jisha', a: 'Harish', p: 'harish', k: [{ n: 'Drisya Harish' }, { n: 'Devesh Harish' }] }] },
  { id: 'purushothaman', n: 'P.K. Purushothaman', s: 'Mini C.M.', a: 'Venu', p: 'purushothaman', y: 100, k: [
    { n: 'Binish', s: 'Bindu', a: 'Binu', p: 'binish', y: 50, k: [{ n: 'Adithya' }] },
    { n: 'Ratheesh', s: 'Sujitha', p: 'ratheesh', y: 60, k: [{ n: 'Sourav' }, { n: 'Akshara' }] },
    { n: 'Aswathy C.M.', s: 'Nirmal Raj', p: 'aswathy', k: [{ n: 'Advaith N.' }, { n: 'Meenakshi' }] }] },
  { id: 'bhaskaran', n: 'P.K. Bhaskaran', s: 'Jayalakshmi', a: 'Mani', p: 'bhaskaran', old: true, k: [
    { n: 'Brijesh V.P.', s: 'Namitha K.P.', p: 'brijesh', k: [{ n: 'Nivedya' }, { n: 'Kannan' }] },
    { n: 'Dhanya V.', s: 'Arun', k: [{ n: 'Niranjana' }] }] },
  { id: 'prabhakaran', n: 'P.K. Prabhakaran', s: 'Balamani', a: 'Prabha', p: 'prabhakaran', k: [
    { n: 'Prasob', s: 'Ahalya Mohan', p: 'prasob', y: 0, k: [{ n: 'Dhakshina' }] },
    { n: 'Prabith', s: 'Athira', p: 'prabith', y: 4, k: [{ n: 'Eashav Nived' }] }] },
  { id: 'lakshmi-devi', n: 'Lakshmi Devi', s: 'Balan Nair P.', a: 'Baby', p: 'lakshmi-devi', k: [
    { n: 'Namitha P.', s: 'Arun', p: 'namitha', k: [{ n: 'Neha' }, { n: 'Nidhi' }] },
    { n: 'Namithesh', s: 'Sindhu', p: 'namithesh', y: 88, k: [{ n: 'Neerav' }] }] },
  { id: 'ravindranadhan', n: 'P.K. Ravindranadhan', s: 'Vasantha', a: 'Ravi', p: 'ravindranadhan', y: 90, k: [
    { n: 'Geethu Ravindran', s: 'Sandeep', p: 'geethu', y: 80, k: [{ n: 'Imatara' }, { n: 'Ihacharu' }] },
    { n: 'Athulnath', p: 'athul', y: 22 }] },
];
/* Shown on the remembrance page. s puts two people in one frame (n is on the left). Photos are in photos/pranamam/. */
const REMEMBERED = [
  { n: 'P. Raghavan Nair', s: 'P.K. Padmavathi Amma', p: 'padmavathi-raghavan' },
  { n: 'P.K. Balakrishnan Nair', p: 'balakrishnan' },
  { n: 'P.K. Gopalakrishnan', p: 'gopalakrishnan' },
  { n: 'P.K. Purushothaman', s: 'Vilasini C.M.', p: 'purushothaman-vilasini' },
  { n: 'Jayalakshmi', p: 'jayalakshmi' },
  { n: 'Balan Nair P.', p: 'balan-nair' },
];
/* width and height of each full photo */
const SIZE = {"family": [1280, 720], "gopika": [960, 1280], "anil": [960, 1280], "aswathy": [1152, 864], "athul": [588, 1280], "balakrishnan": [1400, 1050], "bhaskaran": [600, 364], "binish": [531, 1040], "brijesh": [1400, 1050], "founders": [864, 1152], "geethu": [720, 1280], "gopalakrishnan": [1170, 1112], "harish": [1400, 999], "jayakrishnan": [1152, 864], "lakshmi-devi": [1376, 1032], "namitha": [1400, 889], "namithesh": [787, 1400], "padmavathi": [1115, 896], "prabhakaran": [959, 623], "prabith": [791, 1400], "prasob": [900, 1033], "purushothaman": [1080, 1274], "rajalakshmi": [1005, 1293], "rajitha": [1117, 1400], "ratheesh": [720, 1280], "ravindranadhan": [720, 1280], "reju": [960, 1280], "vijayan": [739, 548]};
