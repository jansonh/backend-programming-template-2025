# Dokumentasi Cocktail API

REST API koktail yang meniru struktur [TheCocktailDB](https://www.thecocktaildb.com/api.php), dibangun dengan **Node.js + Express + MongoDB (Mongoose)**.

## Daftar Isi

1. [Menjalankan Proyek](#menjalankan-proyek)
2. [Format Response & Error](#format-response--error)
3. [Ringkasan Endpoint](#ringkasan-endpoint)
4. [Detail Endpoint](#detail-endpoint)
5. [Model Data](#model-data)
6. [Pemetaan ke TheCocktailDB](#pemetaan-ke-thecocktaildb)

## Menjalankan Proyek

```bash
npm install
cp .env.example .env     # lalu isi DB_CONNECTION dan DB_NAME
npm run seed             # isi 20 cocktail + 30 ingredient contoh
npm run dev              # server jalan di http://localhost:3000
```

Base URL: `http://localhost:3000/api/cocktails`

> `npm run seed` hanya mau berjalan di database localhost (tambahkan `--force` kalau memang sengaja ke database lain, `--reset` untuk menghapus data lama dulu).

### Tes di Postman

1. Import file `docs/Cocktail_API.postman_collection.json`.
2. Variabel `baseUrl` sudah diisi `http://localhost:3000` (ubah di tab *Variables* kalau port berbeda).
3. Klik kanan koleksi, **Run collection**: semua request dijalankan dan tab *Tests* menunjukkan lulus/gagal per request.

## Format Response & Error

Semua response berupa JSON. Endpoint daftar-berhalaman (`/all`, `/ingredient/all`) membungkus hasil dengan metadata; endpoint lain mengembalikan array atau objek langsung.

Format error seragam:

```json
{
  "statusCode": 400,
  "error": "VALIDATION_ERROR",
  "description": "Invalid request",
  "message": "CocktailId must be a whole number"
}
```

| Status | Arti |
|---|---|
| 200 | Berhasil |
| 201 | Data berhasil dibuat |
| 400 | Input tidak valid (ID bukan angka, field wajib kurang, body kosong, JSON rusak) |
| 404 | Data atau route tidak ditemukan |
| 409 | Nama atau ID sudah dipakai |
| 500 | Kesalahan server |

Catatan: nilai dengan spasi pada URL ditulis memakai `_`, misalnya `/category/Soft_Drink` atau `/glass/Highball_glass`.

## Ringkasan Endpoint

| Method | Path | Fungsi |
|---|---|---|
| GET | `/api/cocktails/all` | Semua cocktail (pagination) |
| GET | `/api/cocktails/search/margarita` | Cari berdasarkan nama |
| GET | `/api/cocktails/letter/m` | Cocktail berdasarkan huruf pertama |
| GET | `/api/cocktails/id/10001` | Detail cocktail berdasarkan ID |
| GET | `/api/cocktails/random` | Cocktail acak |
| GET | `/api/cocktails/popular` | Cocktail populer |
| GET | `/api/cocktails/latest` | Cocktail terbaru |
| GET | `/api/cocktails/ingredient/Gin` | Filter satu bahan |
| GET | `/api/cocktails/filter/ingredients?i=Gin,Campari` | Filter banyak bahan (semua harus ada) |
| GET | `/api/cocktails/category/Soft_Drink` | Filter kategori |
| GET | `/api/cocktails/glass/Highball_glass` | Filter jenis gelas |
| GET | `/api/cocktails/country/Italy` | Filter negara asal |
| GET | `/api/cocktails/flavour/Sour` | Filter rasa |
| GET | `/api/cocktails/alcoholic` | Filter beralkohol |
| GET | `/api/cocktails/nonalcoholic` | Filter tanpa alkohol |
| GET | `/api/cocktails/list/categories` | List kategori |
| GET | `/api/cocktails/list/glasses` | List jenis gelas |
| GET | `/api/cocktails/list/countries` | List negara |
| GET | `/api/cocktails/list/flavours` | List rasa |
| GET | `/api/cocktails/stats` | Statistik cocktail |
| POST | `/api/cocktails` | Tambah cocktail |
| PUT | `/api/cocktails/update/10021` | Ubah cocktail |
| DELETE | `/api/cocktails/delete/10021` | Hapus cocktail |
| GET | `/api/cocktails/ingredient/all` | Semua ingredient (pagination) |
| GET | `/api/cocktails/ingredient/search/name/gin` | Cari ingredient berdasarkan nama |
| GET | `/api/cocktails/ingredient/search/id/10` | Detail ingredient berdasarkan ID |
| POST | `/api/cocktails/ingredient` | Tambah ingredient |
| PUT | `/api/cocktails/ingredient/update/31` | Ubah ingredient |
| DELETE | `/api/cocktails/ingredient/delete/31` | Hapus ingredient |

## Detail Endpoint

### 1. Cocktail - Baca & Cari

#### Semua cocktail (pagination)

```http
GET /api/cocktails/all?offset=0&limit=2
```

Daftar semua cocktail urut CocktailId. Query `offset` (default 0) dan `limit` (default 10, maks 100). Response berisi `total` supaya client bisa membuat halaman.

![GET /api/cocktails/all?offset=0&limit=2](screenshots/01-get-semua-cocktail-pagination.jpg)

**Response `200`**

```json
{
  "total": 20,
  "offset": 0,
  "limit": 2,
  "count": 2,
  "data": [
    {
      "Name": "Margarita",
      "CocktailId": 10001,
      "Category": "Ordinary Drink",
      "IBA": "Contemporary Classics",
      "Popular": true,
      "Alcoholic": true,
      "Glass": "Cocktail glass",
      "Flavour": "Sour",
      "Country": "Mexico",
      "Intstructions": "Kocok semua bahan dengan es, saring ke gelas cocktail berbibir garam.",
      "DrinkThumb": "https://example.com/images/margarita.jpg",
      "Ingredient1": "Tequila",
      "Ingredient2": "Triple sec",
      "Ingredient3": "Lime juice",
      "Measure1": "50 ml",
      "Measure2": "25 ml",
      "Measure3": "25 ml",
      "dateModified": "2026-12-05 10:17:15"
    },
    {
      "Name": "Mojito",
      "CocktailId": 10002,
      "Category": "Cocktail",
      "IBA": "Contemporary Classics",
      "Popular": true,
      "Alcoholic": true,
      "Glass": "Highball glass",
      "Flavour": "Refreshing",
      "Country": "Cuba",
      "Intstructions": "Tumbuk mint dengan gula dan jeruk nipis, tambah rum dan es, isi dengan soda.",
      "DrinkThumb": "https://example.com/images/mojito.jpg",
      "Ingredient1": "White rum",
      "Ingredient2": "Lime juice",
      "Ingredient3": "Sugar",
      "Ingredient4": "Mint",
      "Ingredient5": "Soda water",
      "Measure1": "45 ml",
      "Measure2": "25 ml",
      "Measure3": "2 tsp",
      "Measure4": "6 leaves",
      "Measure5": "Top",
      "dateModified": "2026-12-05 10:18:15"
    }
  ]
}
```

#### Cari berdasarkan nama

```http
GET /api/cocktails/search/margarita
```

Pencarian nama (sebagian kata juga cocok, tidak peduli huruf besar/kecil). Pakai `_` untuk spasi, mis. `Old_Fashioned`. Setara `search.php?s=` di TheCocktailDB.

![GET /api/cocktails/search/margarita](screenshots/02-get-cari-berdasarkan-nama.jpg)

**Response `200`**

```json
[
  {
    "Name": "Margarita",
    "CocktailId": 10001,
    "Category": "Ordinary Drink",
    "IBA": "Contemporary Classics",
    "Popular": true,
    "Alcoholic": true,
    "Glass": "Cocktail glass",
    "Flavour": "Sour",
    "Country": "Mexico",
    "Intstructions": "Kocok semua bahan dengan es, saring ke gelas cocktail berbibir garam.",
    "DrinkThumb": "https://example.com/images/margarita.jpg",
    "Ingredient1": "Tequila",
    "Ingredient2": "Triple sec",
    "Ingredient3": "Lime juice",
    "Measure1": "50 ml",
    "Measure2": "25 ml",
    "Measure3": "25 ml",
    "dateModified": "2026-12-05 10:17:15"
  }
]
```

#### Cocktail berdasarkan huruf pertama

```http
GET /api/cocktails/letter/m
```

Semua cocktail yang namanya diawali satu huruf. Setara `search.php?f=`.

![GET /api/cocktails/letter/m](screenshots/03-get-cocktail-berdasarkan-huruf-pertama.jpg)

**Response `200`**

```json
[
  {
    "Name": "Manhattan",
    "CocktailId": 10012,
    "Category": "Cocktail",
    "IBA": "Unforgettables",
    "Popular": false,
    "Alcoholic": true,
    "Glass": "Cocktail glass",
    "Flavour": "Sweet",
    "Country": "USA",
    "Intstructions": "Aduk semua bahan dengan es, saring ke gelas cocktail.",
    "DrinkThumb": "https://example.com/images/manhattan.jpg",
    "Ingredient1": "Whiskey",
    "Ingredient2": "Sweet vermouth",
    "Ingredient3": "Angostura bitters",
    "Measure1": "50 ml",
    "Measure2": "20 ml",
    "Measure3": "2 dashes",
    "dateModified": "2026-12-05 10:28:15"
  },
  {
    "Name": "Margarita",
    "CocktailId": 10001,
    "Category": "Ordinary Drink",
    "IBA": "Contemporary Classics",
    "Popular": true,
    "Alcoholic": true,
    "Glass": "Cocktail glass",
    "Flavour": "Sour",
    "Country": "Mexico",
    "Intstructions": "Kocok semua bahan dengan es, saring ke gelas cocktail berbibir garam.",
    "DrinkThumb": "https://example.com/images/margarita.jpg",
    "Ingredient1": "Tequila",
    "Ingredient2": "Triple sec",
    "Ingredient3": "Lime juice",
    "Measure1": "50 ml",
    "Measure2": "25 ml",
    "Measure3": "25 ml",
    "dateModified": "2026-12-05 10:17:15"
  },
  "... (+3 item lainnya)"
]
```

#### Detail cocktail berdasarkan ID

```http
GET /api/cocktails/id/10001
```

Detail lengkap satu cocktail. `CocktailId` harus angka 10000-20000. Setara `lookup.php?i=`.

![GET /api/cocktails/id/10001](screenshots/04-get-detail-cocktail-berdasarkan-id.jpg)

**Response `200`**

```json
{
  "Name": "Margarita",
  "CocktailId": 10001,
  "Category": "Ordinary Drink",
  "IBA": "Contemporary Classics",
  "Popular": true,
  "Alcoholic": true,
  "Glass": "Cocktail glass",
  "Flavour": "Sour",
  "Country": "Mexico",
  "Intstructions": "Kocok semua bahan dengan es, saring ke gelas cocktail berbibir garam.",
  "DrinkThumb": "https://example.com/images/margarita.jpg",
  "Ingredient1": "Tequila",
  "Ingredient2": "Triple sec",
  "Ingredient3": "Lime juice",
  "Measure1": "50 ml",
  "Measure2": "25 ml",
  "Measure3": "25 ml",
  "dateModified": "2026-12-05 10:17:15"
}
```

#### Cocktail acak

```http
GET /api/cocktails/random
```

Satu cocktail acak. Setara `random.php`.

![GET /api/cocktails/random](screenshots/05-get-cocktail-acak.jpg)

**Response `200`**

```json
{
  "Name": "Daiquiri",
  "CocktailId": 10005,
  "Category": "Ordinary Drink",
  "IBA": "Unforgettables",
  "Popular": false,
  "Alcoholic": true,
  "Glass": "Cocktail glass",
  "Flavour": "Sour",
  "Country": "Cuba",
  "Intstructions": "Kocok semua bahan dengan es, saring ke gelas cocktail dingin.",
  "DrinkThumb": "https://example.com/images/daiquiri.jpg",
  "Ingredient1": "White rum",
  "Ingredient2": "Lime juice",
  "Ingredient3": "Simple syrup",
  "Measure1": "50 ml",
  "Measure2": "25 ml",
  "Measure3": "15 ml",
  "dateModified": "2026-12-05 10:21:15"
}
```

#### Cocktail populer

```http
GET /api/cocktails/popular
```

Cocktail dengan `Popular: true`. Setara `popular.php`.

![GET /api/cocktails/popular](screenshots/06-get-cocktail-populer.jpg)

**Response `200`**

```json
[
  {
    "Name": "Margarita",
    "CocktailId": 10001,
    "Category": "Ordinary Drink",
    "IBA": "Contemporary Classics",
    "Popular": true,
    "Alcoholic": true,
    "Glass": "Cocktail glass",
    "Flavour": "Sour",
    "Country": "Mexico",
    "Intstructions": "Kocok semua bahan dengan es, saring ke gelas cocktail berbibir garam.",
    "DrinkThumb": "https://example.com/images/margarita.jpg",
    "Ingredient1": "Tequila",
    "Ingredient2": "Triple sec",
    "Ingredient3": "Lime juice",
    "Measure1": "50 ml",
    "Measure2": "25 ml",
    "Measure3": "25 ml",
    "dateModified": "2026-12-05 10:17:15"
  },
  {
    "Name": "Mojito",
    "CocktailId": 10002,
    "Category": "Cocktail",
    "IBA": "Contemporary Classics",
    "Popular": true,
    "Alcoholic": true,
    "Glass": "Highball glass",
    "Flavour": "Refreshing",
    "Country": "Cuba",
    "Intstructions": "Tumbuk mint dengan gula dan jeruk nipis, tambah rum dan es, isi dengan soda.",
    "DrinkThumb": "https://example.com/images/mojito.jpg",
    "Ingredient1": "White rum",
    "Ingredient2": "Lime juice",
    "Ingredient3": "Sugar",
    "Ingredient4": "Mint",
    "Ingredient5": "Soda water",
    "Measure1": "45 ml",
    "Measure2": "25 ml",
    "Measure3": "2 tsp",
    "Measure4": "6 leaves",
    "Measure5": "Top",
    "dateModified": "2026-12-05 10:18:15"
  },
  "... (+6 item lainnya)"
]
```

#### Cocktail terbaru

```http
GET /api/cocktails/latest
```

10 cocktail dengan `dateModified` paling baru. Setara `latest.php`.

![GET /api/cocktails/latest](screenshots/07-get-cocktail-terbaru.jpg)

**Response `200`**

```json
[
  {
    "Name": "Fresh Lemonade",
    "CocktailId": 10020,
    "Category": "Soft Drink",
    "Popular": false,
    "Alcoholic": false,
    "Glass": "Highball glass",
    "Flavour": "Sour",
    "Country": "USA",
    "Intstructions": "Campur jus lemon, sirup gula, dan soda di gelas berisi es.",
    "DrinkThumb": "https://example.com/images/fresh-lemonade.jpg",
    "Ingredient1": "Lemon juice",
    "Ingredient2": "Simple syrup",
    "Ingredient3": "Soda water",
    "Measure1": "50 ml",
    "Measure2": "30 ml",
    "Measure3": "150 ml",
    "dateModified": "2026-12-05 10:36:15"
  },
  {
    "Name": "Virgin Colada",
    "CocktailId": 10019,
    "Category": "Soft Drink",
    "Popular": false,
    "Alcoholic": false,
    "Glass": "Hurricane glass",
    "Flavour": "Sweet",
    "Country": "Puerto Rico",
    "Intstructions": "Blender krim kelapa dan jus nanas dengan es hingga halus.",
    "DrinkThumb": "https://example.com/images/virgin-colada.jpg",
    "Ingredient1": "Coconut cream",
    "Ingredient2": "Pineapple juice",
    "Measure1": "30 ml",
    "Measure2": "90 ml",
    "dateModified": "2026-12-05 10:35:15"
  },
  "... (+8 item lainnya)"
]
```

### 2. Cocktail - Filter

#### Filter satu bahan

```http
GET /api/cocktails/ingredient/Gin
```

Cocktail yang mengandung bahan tersebut (salah satu dari Ingredient1-15). Setara `filter.php?i=`.

![GET /api/cocktails/ingredient/Gin](screenshots/08-get-filter-satu-bahan.jpg)

**Response `200`**

```json
[
  {
    "Name": "Negroni",
    "CocktailId": 10004,
    "Category": "Ordinary Drink",
    "IBA": "Unforgettables",
    "Popular": true,
    "Alcoholic": true,
    "Glass": "Old-fashioned glass",
    "Flavour": "Bitter",
    "Country": "Italy",
    "Intstructions": "Aduk semua bahan dengan es di gelas, hias dengan irisan jeruk.",
    "DrinkThumb": "https://example.com/images/negroni.jpg",
    "Ingredient1": "Gin",
    "Ingredient2": "Campari",
    "Ingredient3": "Sweet vermouth",
    "Measure1": "30 ml",
    "Measure2": "30 ml",
    "Measure3": "30 ml",
    "dateModified": "2026-12-05 10:20:15"
  },
  {
    "Name": "Martini",
    "CocktailId": 10007,
    "Category": "Cocktail",
    "IBA": "Unforgettables",
    "Popular": false,
    "Alcoholic": true,
    "Glass": "Cocktail glass",
    "Flavour": "Dry",
    "Country": "USA",
    "Intstructions": "Aduk gin dan vermouth dengan es, saring ke gelas cocktail.",
    "DrinkThumb": "https://example.com/images/martini.jpg",
    "Ingredient1": "Gin",
    "Ingredient2": "Dry vermouth",
    "Measure1": "60 ml",
    "Measure2": "10 ml",
    "dateModified": "2026-12-05 10:23:15"
  },
  "... (+2 item lainnya)"
]
```

#### Filter banyak bahan (semua harus ada)

```http
GET /api/cocktails/filter/ingredients?i=Gin,Campari
```

Cocktail yang mengandung SEMUA bahan di `?i=` (pisahkan koma). Mengembalikan format ringkas. Setara `filter.php?i=Gin,Campari`.

![GET /api/cocktails/filter/ingredients?i=Gin,Campari](screenshots/09-get-filter-banyak-bahan-semua-harus-ada.jpg)

**Response `200`**

```json
[
  {
    "Name": "Negroni",
    "DrinkThumb": "https://example.com/images/negroni.jpg",
    "CocktailId": 10004
  }
]
```

#### Filter kategori

```http
GET /api/cocktails/category/Soft_Drink
```

Format ringkas (Name, DrinkThumb, CocktailId). Pakai `_` untuk spasi. Setara `filter.php?c=`.

![GET /api/cocktails/category/Soft_Drink](screenshots/10-get-filter-kategori.jpg)

**Response `200`**

```json
[
  {
    "Name": "Virgin Mojito",
    "DrinkThumb": "https://example.com/images/virgin-mojito.jpg",
    "CocktailId": 10017
  },
  {
    "Name": "Shirley Temple",
    "DrinkThumb": "https://example.com/images/shirley-temple.jpg",
    "CocktailId": 10018
  },
  "... (+2 item lainnya)"
]
```

#### Filter jenis gelas

```http
GET /api/cocktails/glass/Highball_glass?limit=3
```

Format ringkas. Mendukung `offset` dan `limit`. Setara `filter.php?g=`.

![GET /api/cocktails/glass/Highball_glass?limit=3](screenshots/11-get-filter-jenis-gelas.jpg)

**Response `200`**

```json
[
  {
    "Name": "Mojito",
    "DrinkThumb": "https://example.com/images/mojito.jpg",
    "CocktailId": 10002
  },
  {
    "Name": "Gin Tonic",
    "DrinkThumb": "https://example.com/images/gin-tonic.jpg",
    "CocktailId": 10013
  },
  "... (+1 item lainnya)"
]
```

#### Filter negara asal

```http
GET /api/cocktails/country/Italy
```

Detail lengkap cocktail dari negara tertentu. Mendukung `offset` dan `limit`.

![GET /api/cocktails/country/Italy](screenshots/12-get-filter-negara-asal.jpg)

**Response `200`**

```json
[
  {
    "Name": "Negroni",
    "CocktailId": 10004,
    "Category": "Ordinary Drink",
    "IBA": "Unforgettables",
    "Popular": true,
    "Alcoholic": true,
    "Glass": "Old-fashioned glass",
    "Flavour": "Bitter",
    "Country": "Italy",
    "Intstructions": "Aduk semua bahan dengan es di gelas, hias dengan irisan jeruk.",
    "DrinkThumb": "https://example.com/images/negroni.jpg",
    "Ingredient1": "Gin",
    "Ingredient2": "Campari",
    "Ingredient3": "Sweet vermouth",
    "Measure1": "30 ml",
    "Measure2": "30 ml",
    "Measure3": "30 ml",
    "dateModified": "2026-12-05 10:20:15"
  },
  {
    "Name": "Aperol Spritz",
    "CocktailId": 10016,
    "Category": "Ordinary Drink",
    "IBA": "Contemporary Classics",
    "Popular": true,
    "Alcoholic": true,
    "Glass": "Wine glass",
    "Flavour": "Bitter",
    "Country": "Italy",
    "Intstructions": "Tuang prosecco, Aperol, dan soda ke gelas anggur berisi es.",
    "DrinkThumb": "https://example.com/images/aperol-spritz.jpg",
    "Ingredient1": "Prosecco",
    "Ingredient2": "Aperol",
    "Ingredient3": "Soda water",
    "Measure1": "90 ml",
    "Measure2": "60 ml",
    "Measure3": "30 ml",
    "dateModified": "2026-12-05 10:32:15"
  }
]
```

#### Filter rasa

```http
GET /api/cocktails/flavour/Sour?limit=3
```

Format ringkas. Mendukung `offset` dan `limit`.

![GET /api/cocktails/flavour/Sour?limit=3](screenshots/13-get-filter-rasa.jpg)

**Response `200`**

```json
[
  {
    "Name": "Margarita",
    "DrinkThumb": "https://example.com/images/margarita.jpg",
    "CocktailId": 10001
  },
  {
    "Name": "Daiquiri",
    "DrinkThumb": "https://example.com/images/daiquiri.jpg",
    "CocktailId": 10005
  },
  "... (+1 item lainnya)"
]
```

#### Filter beralkohol

```http
GET /api/cocktails/alcoholic?limit=3
```

Cocktail dengan `Alcoholic: true`, format ringkas. Setara `filter.php?a=Alcoholic`.

![GET /api/cocktails/alcoholic?limit=3](screenshots/14-get-filter-beralkohol.jpg)

**Response `200`**

```json
[
  {
    "Name": "Margarita",
    "DrinkThumb": "https://example.com/images/margarita.jpg",
    "CocktailId": 10001
  },
  {
    "Name": "Mojito",
    "DrinkThumb": "https://example.com/images/mojito.jpg",
    "CocktailId": 10002
  },
  "... (+1 item lainnya)"
]
```

#### Filter tanpa alkohol

```http
GET /api/cocktails/nonalcoholic?limit=3
```

Cocktail dengan `Alcoholic: false`, format ringkas. Setara `filter.php?a=Non_Alcoholic`.

![GET /api/cocktails/nonalcoholic?limit=3](screenshots/15-get-filter-tanpa-alkohol.jpg)

**Response `200`**

```json
[
  {
    "Name": "Virgin Mojito",
    "DrinkThumb": "https://example.com/images/virgin-mojito.jpg",
    "CocktailId": 10017
  },
  {
    "Name": "Shirley Temple",
    "DrinkThumb": "https://example.com/images/shirley-temple.jpg",
    "CocktailId": 10018
  },
  "... (+1 item lainnya)"
]
```

### 3. Cocktail - Daftar Nilai & Statistik

#### List kategori

```http
GET /api/cocktails/list/categories
```

Daftar kategori unik. Setara `list.php?c=list`.

![GET /api/cocktails/list/categories](screenshots/16-get-list-kategori.jpg)

**Response `200`**

```json
[
  "Cocktail",
  "Ordinary Drink",
  "... (+1 item lainnya)"
]
```

#### List jenis gelas

```http
GET /api/cocktails/list/glasses
```

Daftar jenis gelas unik. Setara `list.php?g=list`.

![GET /api/cocktails/list/glasses](screenshots/17-get-list-jenis-gelas.jpg)

**Response `200`**

```json
[
  "Cocktail glass",
  "Copper mug",
  "... (+5 item lainnya)"
]
```

#### List negara

```http
GET /api/cocktails/list/countries
```

Daftar negara asal unik.

![GET /api/cocktails/list/countries](screenshots/18-get-list-negara.jpg)

**Response `200`**

```json
[
  "Brazil",
  "Cuba",
  "... (+5 item lainnya)"
]
```

#### List rasa

```http
GET /api/cocktails/list/flavours
```

Daftar rasa unik.

![GET /api/cocktails/list/flavours](screenshots/19-get-list-rasa.jpg)

**Response `200`**

```json
[
  "Bitter",
  "Dry",
  "... (+4 item lainnya)"
]
```

#### Statistik cocktail

```http
GET /api/cocktails/stats
```

Total cocktail beserta jumlah per kategori, negara, gelas, dan status alkohol.

![GET /api/cocktails/stats](screenshots/20-get-statistik-cocktail.jpg)

**Response `200`**

```json
{
  "total": 20,
  "byCategory": [
    {
      "count": 8,
      "category": "Ordinary Drink"
    },
    {
      "count": 8,
      "category": "Cocktail"
    },
    "... (+1 item lainnya)"
  ],
  "byCountry": [
    {
      "count": 8,
      "country": "USA"
    },
    {
      "count": 3,
      "country": "Cuba"
    },
    "... (+5 item lainnya)"
  ],
  "byGlass": [
    {
      "count": 6,
      "glass": "Cocktail glass"
    },
    {
      "count": 6,
      "glass": "Highball glass"
    },
    "... (+5 item lainnya)"
  ],
  "alcoholStats": [
    {
      "count": 16,
      "alcoholic": true
    },
    {
      "count": 4,
      "alcoholic": false
    }
  ]
}
```

### 4. Cocktail - Tambah, Ubah, Hapus

#### Tambah cocktail

```http
POST /api/cocktails
```

Wajib: `Name` (unik), `CocktailId` (unik, 10000-20000), `Alcoholic`, `Glass`, `Flavour`, `Intstructions`, `DrinkThumb`. Field lain opsional. `dateModified` diisi otomatis. (Nama field `Intstructions` memang begitu penulisannya di database.)

**Request body**

```json
{
  "Name": "Paloma",
  "CocktailId": 10021,
  "Category": "Ordinary Drink",
  "IBA": "Contemporary Classics",
  "Alcoholic": true,
  "Popular": false,
  "Glass": "Highball glass",
  "Flavour": "Sour",
  "Country": "Mexico",
  "Intstructions": "Tuang tequila dan jus jeruk bali ke gelas berisi es, isi dengan soda.",
  "DrinkThumb": "https://example.com/images/paloma.jpg",
  "Ingredient1": "Tequila",
  "Measure1": "50 ml",
  "Ingredient2": "Lime juice",
  "Measure2": "15 ml",
  "Ingredient3": "Soda water",
  "Measure3": "Top"
}
```

![POST /api/cocktails](screenshots/21-post-tambah-cocktail.jpg)

**Response `201`**

```json
{
  "Name": "Paloma",
  "CocktailId": 10021,
  "Category": "Ordinary Drink",
  "IBA": "Contemporary Classics",
  "Popular": false,
  "Alcoholic": true,
  "Glass": "Highball glass",
  "Flavour": "Sour",
  "Country": "Mexico",
  "Intstructions": "Tuang tequila dan jus jeruk bali ke gelas berisi es, isi dengan soda.",
  "DrinkThumb": "https://example.com/images/paloma.jpg",
  "Ingredient1": "Tequila",
  "Ingredient2": "Lime juice",
  "Ingredient3": "Soda water",
  "Measure1": "50 ml",
  "Measure2": "15 ml",
  "Measure3": "Top",
  "dateModified": "2026-12-05 10:37:57",
  "_id": "6b13e985ea04bec3505f675a"
}
```

#### Ubah cocktail

```http
PUT /api/cocktails/update/10021
```

Kirim hanya field yang ingin diubah. `CocktailId` tidak bisa diganti. `dateModified` diperbarui otomatis.

**Request body**

```json
{
  "Popular": true,
  "Flavour": "Sour",
  "Measure1": "60 ml"
}
```

![PUT /api/cocktails/update/10021](screenshots/22-put-ubah-cocktail.jpg)

**Response `200`**

```json
{
  "Name": "Paloma",
  "CocktailId": 10021,
  "Category": "Ordinary Drink",
  "IBA": "Contemporary Classics",
  "Popular": true,
  "Alcoholic": true,
  "Glass": "Highball glass",
  "Flavour": "Sour",
  "Country": "Mexico",
  "Intstructions": "Tuang tequila dan jus jeruk bali ke gelas berisi es, isi dengan soda.",
  "DrinkThumb": "https://example.com/images/paloma.jpg",
  "Ingredient1": "Tequila",
  "Ingredient2": "Lime juice",
  "Ingredient3": "Soda water",
  "Measure1": "60 ml",
  "Measure2": "15 ml",
  "Measure3": "Top",
  "dateModified": "2026-12-05 10:37:57"
}
```

#### Hapus cocktail

```http
DELETE /api/cocktails/delete/10021
```

Menghapus cocktail dan mengembalikan data yang terhapus.

![DELETE /api/cocktails/delete/10021](screenshots/23-delete-hapus-cocktail.jpg)

**Response `200`**

```json
{
  "Name": "Paloma",
  "CocktailId": 10021,
  "Category": "Ordinary Drink",
  "IBA": "Contemporary Classics",
  "Popular": true,
  "Alcoholic": true,
  "Glass": "Highball glass",
  "Flavour": "Sour",
  "Country": "Mexico",
  "Intstructions": "Tuang tequila dan jus jeruk bali ke gelas berisi es, isi dengan soda.",
  "DrinkThumb": "https://example.com/images/paloma.jpg",
  "Ingredient1": "Tequila",
  "Ingredient2": "Lime juice",
  "Ingredient3": "Soda water",
  "Measure1": "60 ml",
  "Measure2": "15 ml",
  "Measure3": "Top",
  "dateModified": "2026-12-05 10:37:57"
}
```

### 5. Ingredient

#### Semua ingredient (pagination)

```http
GET /api/cocktails/ingredient/all?offset=0&limit=2
```

Daftar bahan, urut IngredientId. Mendukung `offset` dan `limit`. Setara `list.php?i=list`.

![GET /api/cocktails/ingredient/all?offset=0&limit=2](screenshots/24-get-semua-ingredient-pagination.jpg)

**Response `200`**

```json
{
  "total": 30,
  "offset": 0,
  "limit": 2,
  "count": 2,
  "data": [
    {
      "IngredientId": 1,
      "Name": "Tequila",
      "Description": "Spirit suling dari agave biru, khas Meksiko.",
      "Type": "Spirit",
      "Alcohol": true,
      "AlcoholByVolume": 40,
      "dateModified": "2026-12-05 10:37:15"
    },
    {
      "IngredientId": 2,
      "Name": "Triple sec",
      "Description": "Likuer rasa kulit jeruk, manis dan harum.",
      "Type": "Liqueur",
      "Alcohol": true,
      "AlcoholByVolume": 30,
      "dateModified": "2026-12-05 10:37:15"
    }
  ]
}
```

#### Cari ingredient berdasarkan nama

```http
GET /api/cocktails/ingredient/search/name/gin
```

Pencarian nama bahan (sebagian kata juga cocok). Setara `search.php?i=`.

![GET /api/cocktails/ingredient/search/name/gin](screenshots/25-get-cari-ingredient-berdasarkan-nama.jpg)

**Response `200`**

```json
[
  {
    "IngredientId": 10,
    "Name": "Gin",
    "Description": "Spirit beraroma juniper.",
    "Type": "Spirit",
    "Alcohol": true,
    "AlcoholByVolume": 40,
    "dateModified": "2026-12-05 10:37:15"
  },
  {
    "IngredientId": 19,
    "Name": "Ginger beer",
    "Description": "Minuman jahe berkarbonasi, pedas hangat.",
    "Type": "Mixer",
    "Alcohol": false,
    "dateModified": "2026-12-05 10:37:15"
  }
]
```

#### Detail ingredient berdasarkan ID

```http
GET /api/cocktails/ingredient/search/id/10
```

`IngredientId` harus angka 1-1000. Setara `lookup.php?iid=`.

![GET /api/cocktails/ingredient/search/id/10](screenshots/26-get-detail-ingredient-berdasarkan-id.jpg)

**Response `200`**

```json
{
  "IngredientId": 10,
  "Name": "Gin",
  "Description": "Spirit beraroma juniper.",
  "Type": "Spirit",
  "Alcohol": true,
  "AlcoholByVolume": 40,
  "dateModified": "2026-12-05 10:37:15"
}
```

#### Tambah ingredient

```http
POST /api/cocktails/ingredient
```

Wajib: `Name` (unik), `IngredientId` (unik, 1-1000), `Alcohol` (true/false). Opsional: `Description`, `Type`, `AlcoholByVolume`.

**Request body**

```json
{
  "IngredientId": 31,
  "Name": "Elderflower liqueur",
  "Description": "Likuer manis beraroma bunga elder.",
  "Type": "Liqueur",
  "Alcohol": true,
  "AlcoholByVolume": 20
}
```

![POST /api/cocktails/ingredient](screenshots/27-post-tambah-ingredient.jpg)

**Response `201`**

```json
{
  "IngredientId": 31,
  "Name": "Elderflower liqueur",
  "Description": "Likuer manis beraroma bunga elder.",
  "Type": "Liqueur",
  "Alcohol": true,
  "AlcoholByVolume": 20,
  "dateModified": "2026-12-05 10:37:57",
  "_id": "6b13e985ea04bec3505f6764"
}
```

#### Ubah ingredient

```http
PUT /api/cocktails/ingredient/update/31
```

Kirim hanya field yang ingin diubah. `IngredientId` tidak bisa diganti.

**Request body**

```json
{
  "AlcoholByVolume": 22,
  "Description": "Likuer manis beraroma bunga elder (diperbarui)."
}
```

![PUT /api/cocktails/ingredient/update/31](screenshots/28-put-ubah-ingredient.jpg)

**Response `200`**

```json
{
  "IngredientId": 31,
  "Name": "Elderflower liqueur",
  "Description": "Likuer manis beraroma bunga elder (diperbarui).",
  "Type": "Liqueur",
  "Alcohol": true,
  "AlcoholByVolume": 22,
  "dateModified": "2026-12-05 10:37:57"
}
```

#### Hapus ingredient

```http
DELETE /api/cocktails/ingredient/delete/31
```

Menghapus bahan dan mengembalikan data yang terhapus.

![DELETE /api/cocktails/ingredient/delete/31](screenshots/29-delete-hapus-ingredient.jpg)

**Response `200`**

```json
{
  "IngredientId": 31,
  "Name": "Elderflower liqueur",
  "Description": "Likuer manis beraroma bunga elder (diperbarui).",
  "Type": "Liqueur",
  "Alcohol": true,
  "AlcoholByVolume": 22,
  "dateModified": "2026-12-05 10:37:57"
}
```

### 6. Contoh Error

#### ID bukan angka

```http
GET /api/cocktails/id/abc
```

CocktailId harus bilangan bulat.

![GET /api/cocktails/id/abc](screenshots/30-get-id-bukan-angka.jpg)

**Response `400`**

```json
{
  "statusCode": 400,
  "error": "VALIDATION_ERROR",
  "description": "Invalid request",
  "message": "CocktailId must be a whole number"
}
```

#### ID di luar rentang

```http
GET /api/cocktails/id/99999
```

CocktailId harus 10000-20000.

![GET /api/cocktails/id/99999](screenshots/31-get-id-di-luar-rentang.jpg)

**Response `400`**

```json
{
  "statusCode": 400,
  "error": "VALIDATION_ERROR",
  "description": "Invalid request",
  "message": "CocktailId must be within the range of 10000 to 20000"
}
```

#### ID tidak ditemukan

```http
GET /api/cocktails/id/19999
```

ID valid tetapi tidak ada datanya.

![GET /api/cocktails/id/19999](screenshots/32-get-id-tidak-ditemukan.jpg)

**Response `404`**

```json
{
  "statusCode": 404,
  "error": "NOT_FOUND_ERROR",
  "description": "Empty response, not found",
  "message": "Cocktail not found"
}
```

#### Huruf lebih dari satu

```http
GET /api/cocktails/letter/ab
```

Harus tepat satu huruf.

![GET /api/cocktails/letter/ab](screenshots/33-get-huruf-lebih-dari-satu.jpg)

**Response `400`**

```json
{
  "statusCode": 400,
  "error": "VALIDATION_ERROR",
  "description": "Invalid request",
  "message": "letter must be a single alphabet character"
}
```

#### Tipe list tidak dikenal

```http
GET /api/cocktails/list/foo
```

Tipe valid: categories, glasses, countries, flavours.

![GET /api/cocktails/list/foo](screenshots/34-get-tipe-list-tidak-dikenal.jpg)

**Response `400`**

```json
{
  "statusCode": 400,
  "error": "VALIDATION_ERROR",
  "description": "Invalid request",
  "message": "type must be one of: categories, glasses, countries, flavours"
}
```

#### Filter bahan tanpa query

```http
GET /api/cocktails/filter/ingredients
```

Query `i` wajib diisi.

![GET /api/cocktails/filter/ingredients](screenshots/35-get-filter-bahan-tanpa-query.jpg)

**Response `400`**

```json
{
  "statusCode": 400,
  "error": "VALIDATION_ERROR",
  "description": "Invalid request",
  "message": "Query \"i\" is required, e.g. ?i=Gin,Lime"
}
```

#### Karakter spesial tidak membuat server error

```http
GET /api/cocktails/search/((
```

Input diperlakukan sebagai teks biasa (bukan regex), sehingga hasilnya 404, bukan 500.

![GET /api/cocktails/search/((](screenshots/36-get-karakter-spesial-tidak-membuat-server-error.jpg)

**Response `404`**

```json
{
  "statusCode": 404,
  "error": "NOT_FOUND_ERROR",
  "description": "Empty response, not found",
  "message": "Cocktail not found"
}
```

#### Tambah dengan body kosong

```http
POST /api/cocktails
```

Body kosong ditolak.

**Request body**

```json
{}
```

![POST /api/cocktails](screenshots/37-post-tambah-dengan-body-kosong.jpg)

**Response `400`**

```json
{
  "statusCode": 400,
  "error": "EMPTY_BODY_ERROR",
  "description": "Empty body is not allowed. Please fill the body",
  "message": "Request body is empty"
}
```

#### Tambah dengan field wajib kurang

```http
POST /api/cocktails
```

Field wajib `Glass`, `Flavour`, dst. tidak ada.

**Request body**

```json
{
  "Name": "Tanpa Gelas",
  "CocktailId": 10050,
  "Alcoholic": true
}
```

![POST /api/cocktails](screenshots/38-post-tambah-dengan-field-wajib-kurang.jpg)

**Response `400`**

```json
{
  "statusCode": 400,
  "error": "VALIDATION_ERROR",
  "description": "Invalid request",
  "message": "Path `DrinkThumb` is required.; Path `Intstructions` is required.; Path `Flavour` is required.; Path `Glass` is required."
}
```

#### Tambah dengan nama duplikat

```http
POST /api/cocktails
```

Name sudah dipakai.

**Request body**

```json
{
  "Name": "Margarita",
  "CocktailId": 10099,
  "Category": "Ordinary Drink",
  "IBA": "Contemporary Classics",
  "Alcoholic": true,
  "Popular": false,
  "Glass": "Highball glass",
  "Flavour": "Sour",
  "Country": "Mexico",
  "Intstructions": "Tuang tequila dan jus jeruk bali ke gelas berisi es, isi dengan soda.",
  "DrinkThumb": "https://example.com/images/paloma.jpg",
  "Ingredient1": "Tequila",
  "Measure1": "50 ml",
  "Ingredient2": "Lime juice",
  "Measure2": "15 ml",
  "Ingredient3": "Soda water",
  "Measure3": "Top"
}
```

![POST /api/cocktails](screenshots/39-post-tambah-dengan-nama-duplikat.jpg)

**Response `409`**

```json
{
  "statusCode": 409,
  "error": "Name_ALREADY_TAKEN_ERROR",
  "description": "This Name already taken, try use another",
  "message": "Name already exists"
}
```

#### Tambah dengan ID duplikat

```http
POST /api/cocktails
```

CocktailId sudah dipakai.

**Request body**

```json
{
  "Name": "Nama Baru",
  "CocktailId": 10001,
  "Category": "Ordinary Drink",
  "IBA": "Contemporary Classics",
  "Alcoholic": true,
  "Popular": false,
  "Glass": "Highball glass",
  "Flavour": "Sour",
  "Country": "Mexico",
  "Intstructions": "Tuang tequila dan jus jeruk bali ke gelas berisi es, isi dengan soda.",
  "DrinkThumb": "https://example.com/images/paloma.jpg",
  "Ingredient1": "Tequila",
  "Measure1": "50 ml",
  "Ingredient2": "Lime juice",
  "Measure2": "15 ml",
  "Ingredient3": "Soda water",
  "Measure3": "Top"
}
```

![POST /api/cocktails](screenshots/40-post-tambah-dengan-id-duplikat.jpg)

**Response `409`**

```json
{
  "statusCode": 409,
  "error": "CoktailID_ALREADY_TAKEN_ERROR",
  "description": "This CocktailID already taken, try use another",
  "message": "CocktailId already exists"
}
```

#### Ubah ID yang tidak ada

```http
PUT /api/cocktails/update/19999
```

Tidak ada cocktail dengan ID itu.

**Request body**

```json
{
  "Popular": true
}
```

![PUT /api/cocktails/update/19999](screenshots/41-put-ubah-id-yang-tidak-ada.jpg)

**Response `404`**

```json
{
  "statusCode": 404,
  "error": "NOT_FOUND_ERROR",
  "description": "Empty response, not found",
  "message": "Cocktail not found"
}
```

#### Hapus ID yang tidak ada

```http
DELETE /api/cocktails/delete/19999
```

Tidak ada cocktail dengan ID itu.

![DELETE /api/cocktails/delete/19999](screenshots/42-delete-hapus-id-yang-tidak-ada.jpg)

**Response `404`**

```json
{
  "statusCode": 404,
  "error": "NOT_FOUND_ERROR",
  "description": "Empty response, not found",
  "message": "Cocktail not found"
}
```

#### Route tidak ada

```http
GET /api/cocktails/tidak-ada/sama-sekali
```

Route yang tidak terdaftar.

![GET /api/cocktails/tidak-ada/sama-sekali](screenshots/43-get-route-tidak-ada.jpg)

**Response `404`**

```json
{
  "statusCode": 404,
  "error": "ROUTE_NOT_FOUND_ERROR",
  "description": "Route not found",
  "message": "Route not found"
}
```

## Model Data

### Cocktail

| Field | Tipe | Wajib | Keterangan |
|---|---|---|---|
| `CocktailId` | Number | Ya | Unik, 10000-20000 |
| `Name` | String | Ya | Unik |
| `Alcoholic` | Boolean | Ya | true = beralkohol |
| `Glass` | String | Ya | Jenis gelas |
| `Flavour` | String | Ya | Profil rasa |
| `Intstructions` | String | Ya | Cara membuat (bahasa utama) |
| `DrinkThumb` | String | Ya | URL gambar |
| `Category` | String | Tidak | Mis. Cocktail, Ordinary Drink, Soft Drink |
| `Country` | String | Tidak | Negara asal |
| `Popular` | Boolean | Tidak | Default false |
| `IBA, Tags, DrinkAlternate` | String | Tidak | Metadata tambahan |
| `IntstructionsES/DE/FR/IT/ZH_HANS/ZH_HANT` | String | Tidak | Terjemahan cara membuat |
| `Ingredient1-15, Measure1-15` | String | Tidak | Bahan dan takarannya, berpasangan |
| `ImageSource, ImageAttribution, CreativeCommonsConfirmed` | String | Tidak | Info lisensi gambar |
| `dateModified` | String | Otomatis | Waktu perubahan terakhir |

### Ingredient

| Field | Tipe | Wajib | Keterangan |
|---|---|---|---|
| `IngredientId` | Number | Ya | Unik, 1-1000 |
| `Name` | String | Ya | Unik |
| `Alcohol` | Boolean | Ya | Mengandung alkohol atau tidak |
| `Description` | String | Tidak | Deskripsi bahan |
| `Type` | String | Tidak | Mis. Spirit, Liqueur, Juice |
| `AlcoholByVolume` | Number | Tidak | Kadar alkohol (%) |
| `dateModified` | String | Otomatis | Waktu perubahan terakhir |

## Pemetaan ke TheCocktailDB

| TheCocktailDB | Cocktail API ini |
|---|---|
| `search.php?s=margarita` | `GET /api/cocktails/search/margarita` |
| `search.php?f=a` | `GET /api/cocktails/letter/a` |
| `search.php?i=vodka` | `GET /api/cocktails/ingredient/search/name/vodka` |
| `lookup.php?i=11007` | `GET /api/cocktails/id/10001` |
| `lookup.php?iid=552` | `GET /api/cocktails/ingredient/search/id/10` |
| `random.php` | `GET /api/cocktails/random` |
| `filter.php?i=Gin` | `GET /api/cocktails/ingredient/Gin` |
| `filter.php?i=Gin,Campari` | `GET /api/cocktails/filter/ingredients?i=Gin,Campari` |
| `filter.php?a=Alcoholic` | `GET /api/cocktails/alcoholic` |
| `filter.php?c=Cocktail` | `GET /api/cocktails/category/Cocktail` |
| `filter.php?g=Cocktail_glass` | `GET /api/cocktails/glass/Cocktail_glass` |
| `list.php?c=list` | `GET /api/cocktails/list/categories` |
| `list.php?g=list` | `GET /api/cocktails/list/glasses` |
| `list.php?i=list` | `GET /api/cocktails/ingredient/all` |
| `latest.php` | `GET /api/cocktails/latest` |
| `popular.php` | `GET /api/cocktails/popular` |

Tambahan di luar TheCocktailDB: operasi tulis (POST/PUT/DELETE), filter negara dan rasa, serta `/stats`.
