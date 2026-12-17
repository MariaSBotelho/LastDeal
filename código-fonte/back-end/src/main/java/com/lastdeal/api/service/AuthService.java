package com.lastdeal.api.service;

import com.lastdeal.api.domain.model.Auth;
import com.lastdeal.api.domain.model.Company;
import com.lastdeal.api.domain.model.Profile;
import com.lastdeal.api.dto.request.LoginRequest;
import com.lastdeal.api.dto.response.LoginResponse;
import com.lastdeal.api.repository.AuthRepository;
import com.lastdeal.api.repository.CompanyRepository;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.lastdeal.api.repository.ProfileRepository;

import java.util.UUID;
import com.lastdeal.api.dto.request.RegisterRequest;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;

@Service
public class AuthService {

    private final AuthRepository authRepository;
    private final ProfileRepository profileRepository;
    private final CompanyRepository companyRepository;
    private final PasswordEncoder passwordEncoder;

    public AuthService(AuthRepository authRepository, 
                       ProfileRepository profileRepository, 
                       CompanyRepository companyRepository) {
        this.authRepository = authRepository;
        this.profileRepository = profileRepository;
        this.companyRepository = companyRepository;
        this.passwordEncoder = new BCryptPasswordEncoder();
    }


    @Transactional
    public void register(RegisterRequest request) {
        if (request.email == null || !request.email.contains("@") || request.password == null || request.password.length() < 8)
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Informe um e-mail válido e senha com pelo menos 8 caracteres.");
        if (authRepository.findByCredential(request.email.trim().toLowerCase()).isPresent())
            throw new ResponseStatusException(HttpStatus.CONFLICT, "E-mail já cadastrado.");
        boolean companyAccount = "COMPANY".equalsIgnoreCase(request.userType);
        if (companyAccount && (blank(request.name) || blank(request.cnpj) || blank(request.sectorId) || blank(request.cep) || blank(request.street) || blank(request.neighbor) || blank(request.number) || blank(request.city) || blank(request.uf)))
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Preencha todos os dados obrigatórios do estabelecimento.");
        Auth auth = authRepository.save(new Auth(UUID.randomUUID().toString(), request.email.trim().toLowerCase(), passwordEncoder.encode(request.password), companyAccount ? "COMPANY" : "CUSTOMER"));
        Profile profile = profileRepository.save(new Profile(UUID.randomUUID().toString(), auth));
        if (companyAccount) {
            Company c = new Company();
            c.setId(UUID.randomUUID().toString()); c.setProfileId(profile.getId()); c.setSectorId(request.sectorId);
            c.setName(request.name); c.setCnpj(request.cnpj); c.setAddressCep(request.cep);
            c.setAddressStreet(request.street); c.setAddressNeighbor(request.neighbor); c.setAddressNumber(request.number);
            c.setAddressCity(request.city); c.setAddressUf(request.uf); c.setAddressComplement(request.complement);
            c.setWhatsapp(request.whatsapp); c.setStatus("ATIVO");
            companyRepository.save(c);
        }
    }
    private static boolean blank(String s) { return s == null || s.isBlank(); }

    @Transactional(readOnly = true)
    public LoginResponse authenticate(LoginRequest request) {
        Auth auth = authRepository.findByCredential(request.getCredential())
                .orElseThrow(() -> new RuntimeException("Credenciais inválidas."));

        if (!passwordEncoder.matches(request.getPassword(), auth.getPasswordDigest())) {
            throw new RuntimeException("Credenciais inválidas.");
        }

        String companyId = null;
        String companyName = null;

        Profile profile = profileRepository.findByAuthId(auth.getId()).orElse(null);
        if (profile != null) {
            Company company = companyRepository.findByProfileId(profile.getId()).orElse(null);
            if (company != null) {
                companyId = company.getId();
                companyName = company.getName();
            }
        }

        String simulatedToken = "jwt-session-" + UUID.randomUUID();

        return new LoginResponse(
                auth.getId(),
                auth.getCredential(),
                auth.getRole(),
                companyId,
                companyName,
                simulatedToken
        );
    }
}