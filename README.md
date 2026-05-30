# Internship Tracking System

## Proje Hakkında

Bu proje, Spring Boot kullanılarak geliştirilmiş bir staj takip sistemi uygulamasıdır.

Proje kapsamında öğrencilerin kayıt edilmesi, güncellenmesi, silinmesi ve listelenmesi işlemleri gerçekleştirilmektedir.

## Kullanılan Teknolojiler

- Java
- Spring Boot
- Spring Data JPA
- Spring Security
- H2 Database
- Maven
- Postman

## Proje Yapısı

### Entity
Veritabanı tablolarını temsil eden sınıflar.

### Repository
CRUD işlemlerinin gerçekleştirildiği katman.

### Service
İş mantığının bulunduğu katman.

### Controller
HTTP isteklerinin karşılandığı katman.

### DTO
Veri transfer nesneleri.

### Exception
Hata yönetimi işlemleri.

### Security
Role Based Access Control (RBAC) yapısı.

## Güvenlik

Spring Security kullanılmıştır.

### USER
- GET işlemleri yapabilir.

### ADMIN
- GET
- POST
- PUT
- DELETE işlemleri yapabilir.

Örnek kullanıcılar:

Username: user
Password: 1234

Username: admin
Password: 1234

## Derived Query Methods

Projede aşağıdaki sorgular bulunmaktadır:

- Öğrenciyi adına göre bulma
- Öğrenciyi e-posta adresine göre bulma
- Bölüme göre öğrencileri listeleme

## Veritabanı

H2 In-Memory Database kullanılmıştır.

H2 Console:

http://localhost:8080/h2-console

JDBC URL:

jdbc:h2:mem:testdb

## API Endpointleri

### Öğrenci Ekle

POST /students

### Tüm Öğrencileri Listele

GET /students

### ID ile Öğrenci Getir

GET /students/{id}

### Öğrenci Güncelle

PUT /students/{id}

### Öğrenci Sil

DELETE /students/{id}

## Projeyi Çalıştırma

1. Projeyi indir.
2. IntelliJ IDEA ile aç.
3. Maven bağımlılıklarını yükle.
4. Uygulamayı çalıştır.
5. Postman ile test et.

## Geliştirici

Gülnihal Taşkanat

Yönetim Bilişim Sistemleri