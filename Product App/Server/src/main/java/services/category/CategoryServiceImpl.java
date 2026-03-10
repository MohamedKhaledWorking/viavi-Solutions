package services.category;

import io.quarkus.panache.common.Sort;
import jakarta.enterprise.context.ApplicationScoped;
import model.Category;
import model.dto.CategoryDto;

import java.util.List;
import java.util.stream.Collectors;

@ApplicationScoped
public class CategoryServiceImpl implements CategoryService {

    @Override
    public List<CategoryDto> list() {
        return Category.<Category>listAll(Sort.by("name")).stream()
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    private CategoryDto toDto(Category c) {
        CategoryDto dto = new CategoryDto();
        dto.id = c.id;
        dto.name = c.name;
        dto.slug = c.slug;
        dto.description = c.description;
        dto.image = c.image;
        return dto;
    }
}