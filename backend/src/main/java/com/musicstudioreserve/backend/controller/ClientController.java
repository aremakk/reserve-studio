package com.musicstudioreserve.backend.controller;

import com.musicstudioreserve.backend.dto.ClientSummaryResponse;
import com.musicstudioreserve.backend.entity.Client;
import com.musicstudioreserve.backend.repository.ClientRepository;
import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/clients")
public class ClientController {

    private final ClientRepository clientRepository;

    public ClientController(ClientRepository clientRepository) {
        this.clientRepository = clientRepository;
    }

    @GetMapping
    public List<ClientSummaryResponse> getClients() {
        List<Client> clients = clientRepository.findAll();
        return clients.stream().map(client -> {
            ClientSummaryResponse dto = new ClientSummaryResponse();
            dto.setId(client.getId());
            dto.setDisplayName(client.getDisplayName());
            return dto;
        }).toList();
    }
}
