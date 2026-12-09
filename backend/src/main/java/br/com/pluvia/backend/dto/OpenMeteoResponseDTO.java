package br.com.pluvia.backend.dto;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@JsonIgnoreProperties(ignoreUnknown = true)
public class OpenMeteoResponseDTO {

    private Daily daily;

    public Daily getDaily() {
        return daily;
    }

    public void setDaily(Daily daily) {
        this.daily = daily;
    }

    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class Daily {

        private List<LocalDate> time;

        @JsonProperty("temperature_2m_max")
        private List<BigDecimal> temperature2mMax;

        @JsonProperty("temperature_2m_min")
        private List<BigDecimal> temperature2mMin;

        @JsonProperty("precipitation_sum")
        private List<BigDecimal> precipitationSum;

        @JsonProperty("et0_fao_evapotranspiration")
        private List<BigDecimal> et0FaoEvapotranspiration;

        public List<LocalDate> getTime() { return time; }
        public void setTime(List<LocalDate> time) { this.time = time; }

        public List<BigDecimal> getTemperature2mMax() { return temperature2mMax; }
        public void setTemperature2mMax(List<BigDecimal> temperature2mMax) { this.temperature2mMax = temperature2mMax; }

        public List<BigDecimal> getTemperature2mMin() { return temperature2mMin; }
        public void setTemperature2mMin(List<BigDecimal> temperature2mMin) { this.temperature2mMin = temperature2mMin; }

        public List<BigDecimal> getPrecipitationSum() { return precipitationSum; }
        public void setPrecipitationSum(List<BigDecimal> precipitationSum) { this.precipitationSum = precipitationSum; }

        public List<BigDecimal> getEt0FaoEvapotranspiration() { return et0FaoEvapotranspiration; }
        public void setEt0FaoEvapotranspiration(List<BigDecimal> et0FaoEvapotranspiration) { this.et0FaoEvapotranspiration = et0FaoEvapotranspiration; }
    }
}