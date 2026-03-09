package dto;

/**
 * DTO para enviar estatistica para frontend por local
 * local - local;
 * numProj - numero de projetos concorrentes;
 * numProj_percent - percentagem de projetos concorrentes;
 * acceptedProj - número de projetos aceites a concurso;
 * acceptedProj_percent - percentagem de projetos aceites a concurso;
 * finishProj - numero de projetos acabados;
 * finishProj_percent - percentagem de projetos acabados;
 */
public class Statistic_LocalDto {

    private String local;
    private int numProj;
    private double numProj_percent;
    private int acceptedProj;
    private double acceptedProj_percent;
    private int finishProj;
    private double finishProj_percent;

    public Statistic_LocalDto() {
    }

    public String getLocal() {
        return local;
    }

    public void setLocal(String local) {
        this.local = local;
    }

    public int getNumProj() {
        return numProj;
    }

    public void setNumProj(int numProj) {
        this.numProj = numProj;
    }

    public double getNumProj_percent() {
        return numProj_percent;
    }

    public void setNumProj_percent(double numProj_percent) {
        this.numProj_percent = numProj_percent;
    }

    public int getAcceptedProj() {
        return acceptedProj;
    }

    public void setAcceptedProj(int acceptedProj) {
        this.acceptedProj = acceptedProj;
    }

    public double getAcceptedProj_percent() {
        return acceptedProj_percent;
    }

    public void setAcceptedProj_percent(double acceptedProj_percent) {
        this.acceptedProj_percent = acceptedProj_percent;
    }

    public int getFinishProj() {
        return finishProj;
    }

    public void setFinishProj(int finishProj) {
        this.finishProj = finishProj;
    }

    public double getFinishProj_percent() {
        return finishProj_percent;
    }

    public void setFinishProj_percent(double finishProj_percent) {
        this.finishProj_percent = finishProj_percent;
    }
}
