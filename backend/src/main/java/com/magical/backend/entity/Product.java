package com.magical.backend.entity;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import jakarta.persistence.Id;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
@Entity
@Table(name="products")
public class Product {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
     private Long id;
    private String name;
    private String category;
    private double price;
    private double rating;
    private String skinType;
    private String concern;
    private String image;
    public Long getId() {
    return id;
}

public void setId(Long id) {
    this.id = id;
}

public String getName() {
    return name;
}

public void setName(String name) {
    this.name = name;
}

public String getCategory() {
    return category;
}

public void setCategory(String category) {
    this.category = category;
}

public double getPrice() {
    return price;
}

public void setPrice(double price) {
    this.price = price;
}

public double getRating() {
    return rating;
}

public void setRating(double rating) {
    this.rating = rating;
}

public String getSkinType() {
    return skinType;
}

public void setSkinType(String skinType) {
    this.skinType = skinType;
}

public String getConcern() {
    return concern;
}

public void setConcern(String concern) {
    this.concern = concern;
}

public String getImage() {
    return image;
}

public void setImage(String image) {
    this.image = image;
}
}