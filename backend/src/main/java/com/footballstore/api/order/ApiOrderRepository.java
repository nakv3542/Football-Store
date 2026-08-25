package com.footballstore.api.order;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ApiOrderRepository extends JpaRepository<ApiOrder, String> {

    List<ApiOrder> findByUserIdOrderByCreatedAtDesc(String userId);
}
