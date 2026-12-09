package br.com.pluvia.backend.service;

import br.com.pluvia.backend.dto.OpenMeteoResponseDTO;
import br.com.pluvia.backend.model.HistoricoClimatico;
import br.com.pluvia.backend.model.Propriedade;
import br.com.pluvia.backend.repository.HistoricoClimaticoRepository;
import br.com.pluvia.backend.repository.PropriedadeRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.client.RestClient;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;

@Service
public class OpenMeteoService {

    private final PropriedadeRepository propriedadeRepository;
    private final HistoricoClimaticoRepository historicoRepository;
    private final RestClient restClient;
    private final RestClient archiveClient = RestClient.create("https://archive-api.open-meteo.com/v1");

    public OpenMeteoService(PropriedadeRepository propriedadeRepository,
                            HistoricoClimaticoRepository historicoRepository) {
        this.propriedadeRepository = propriedadeRepository;
        this.historicoRepository = historicoRepository;
        this.restClient = RestClient.create("https://api.open-meteo.com/v1");
    }

    @Transactional
    public List<HistoricoClimatico> sincronizarPrevisao(Integer idPropriedade, int diasPrevisao) {
        Propriedade propriedade = propriedadeRepository.findById(idPropriedade)
                .orElseThrow(() -> new RuntimeException("Propriedade não encontrada com ID: " + idPropriedade));

        // Limita entre 1 e 16 dias (limite gratuito da Open-Meteo)
        int dias = Math.max(1, Math.min(diasPrevisao, 16));

        String uri = String.format(Locale.US,
                "/forecast?latitude=%s&longitude=%s&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,et0_fao_evapotranspiration&timezone=America/Sao_Paulo&forecast_days=%d",
                propriedade.getLatitude(), propriedade.getLongitude(), dias);

        OpenMeteoResponseDTO response = restClient.get()
                .uri(uri)
                .retrieve()
                .body(OpenMeteoResponseDTO.class);

        if (response == null || response.getDaily() == null || response.getDaily().getTime() == null) {
            throw new RuntimeException("Não foi possível obter dados climáticos da Open-Meteo.");
        }

        OpenMeteoResponseDTO.Daily daily = response.getDaily();
        List<HistoricoClimatico> salvos = new ArrayList<>();

        for (int i = 0; i < daily.getTime().size(); i++) {
            LocalDate data = daily.getTime().get(i);

            HistoricoClimatico registro = historicoRepository
                    .findByPropriedadeIdPropriedadeAndDataRegistro(idPropriedade, data)
                    .orElse(new HistoricoClimatico());

            registro.setPropriedade(propriedade);
            registro.setDataRegistro(data);
            registro.setTemperaturaMax(daily.getTemperature2mMax().get(i));
            registro.setTemperaturaMin(daily.getTemperature2mMin().get(i));
            registro.setPrecipitacaoMm(daily.getPrecipitationSum().get(i));
            registro.setEt0(daily.getEt0FaoEvapotranspiration().get(i));

            salvos.add(historicoRepository.save(registro));
        }

        return salvos;
    }

    @Transactional
    public List<HistoricoClimatico> sincronizarHistoricoPassado(Integer idPropriedade, LocalDate inicio, LocalDate fim) {
        Propriedade propriedade = propriedadeRepository.findById(idPropriedade)
                .orElseThrow(() -> new RuntimeException("Propriedade não encontrada com ID: " + idPropriedade));

        String uri = String.format(Locale.US,
                "/archive?latitude=%s&longitude=%s&start_date=%s&end_date=%s&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,et0_fao_evapotranspiration&timezone=America/Sao_Paulo",
                propriedade.getLatitude(), propriedade.getLongitude(), inicio, fim);

        OpenMeteoResponseDTO response = archiveClient.get()
                .uri(uri)
                .retrieve()
                .body(OpenMeteoResponseDTO.class);

        if (response == null || response.getDaily() == null || response.getDaily().getTime() == null) {
            throw new RuntimeException("Não foi possível obter o histórico climático da Open-Meteo.");
        }

        OpenMeteoResponseDTO.Daily daily = response.getDaily();
        List<HistoricoClimatico> salvos = new ArrayList<>();

        for (int i = 0; i < daily.getTime().size(); i++) {
            LocalDate data = daily.getTime().get(i);

            HistoricoClimatico registro = historicoRepository
                    .findByPropriedadeIdPropriedadeAndDataRegistro(idPropriedade, data)
                    .orElse(new HistoricoClimatico());

            registro.setPropriedade(propriedade);
            registro.setDataRegistro(data);
            registro.setTemperaturaMax(daily.getTemperature2mMax().get(i));
            registro.setTemperaturaMin(daily.getTemperature2mMin().get(i));
            registro.setPrecipitacaoMm(daily.getPrecipitationSum().get(i));
            registro.setEt0(daily.getEt0FaoEvapotranspiration().get(i));

            salvos.add(historicoRepository.save(registro));
        }

        return salvos;
    }

}