# Staj Takip Sistemi

Bu proje, Spring Boot kullanılarak geliştirilmiş bir staj takip sistemi uygulamasıdır.

Proje kapsamında stajyer kayıtlarının eklenmesi, listelenmesi, güncellenmesi ve silinmesi işlemleri yapılabilmektedir. Ayrıca dashboard, canlı saat ve firma rehberi gibi arayüz özellikleri de bulunmaktadır.

## Kullanılan Teknolojiler

- Java
- Spring Boot
- Spring Data JPA
- Spring Security
- H2 Database
- Maven
- HTML
- CSS
- JavaScript
- Postman
- GitHub

## Proje Yapısı

### Entity
Veritabanındaki tabloları temsil eden sınıflar bu katmanda yer almaktadır.

### DTO
Kullanıcıdan alınan verilerin taşınması için kullanılmıştır.

### Repository
Veritabanı işlemleri ve derived query methodlar bu katmanda tanımlanmıştır.

### Service
İş mantığı ve servis kuralları bu katmanda yazılmıştır.

### Controller
HTTP isteklerinin karşılandığı ve API uç noktalarının tanımlandığı katmandır.

### Exception
Hata yönetimi için özel hata sınıfları ve global hata yakalama yapısı kullanılmıştır.

### Config
Spring Security ayarları ve rol bazlı erişim kontrolü bu katmanda yapılmıştır.

## Özellikler

- Stajyer ekleme
- Stajyer listeleme
- Stajyer güncelleme
- Stajyer silme
- Firma rehberi görüntüleme
- Dashboard ekranı
- Canlı saat gösterimi
- H2 veritabanı kullanımı
- DTO ve Validation kullanımı
- Exception handling
- Spring Security ile RBAC kullanımı
- Derived query method kullanımı

## API Endpointleri

### Tüm Stajyerleri Listeleme

GET /students

### ID ile Stajyer Getirme

GET /students/{id}

### Stajyer Ekleme

POST /students

Örnek JSON:

```json
{
  "name": "Gülnihal Taşkanat",
  "email": "BB Bilişim",
  "department": "Proje ve İş Geliştirme"
}