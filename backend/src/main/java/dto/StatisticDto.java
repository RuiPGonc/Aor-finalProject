package dto;

import java.util.ArrayList;

/**
 * DTO para enviar estatistica sobre um concurso para frontend
 * name - nome do concurso;
 * startDate - data de inicio;
 * endDate - data final;
 * average_num_members - número médio de membros dos projetos;
 * average_timeToFinish_projects - tempo médio, em dias, de duração dos projetos;
 * stats_by_local - lista do tipo Statistic_LocalDto com informação de cada local;
 */
public class StatisticDto {

    private String name;
    private String startDate;
    private String endDate;
    private double average_num_members;
    private double average_timeToFinish_projects;
    private ArrayList<Statistic_LocalDto> stats_by_local;


    public StatisticDto() {
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getStartDate() {
        return startDate;
    }

    public void setStartDate(String startDate) {
        this.startDate = startDate;
    }

    public String getEndDate() {
        return endDate;
    }

    public void setEndDate(String endDate) {
        this.endDate = endDate;
    }

    public double getAverage_num_members() {
        return average_num_members;
    }

    public void setAverage_num_members(double average_num_members) {
        this.average_num_members = average_num_members;
    }

    public double getAverage_timeToFinish_projects() {
        return average_timeToFinish_projects;
    }

    public void setAverage_timeToFinish_projects(double average_timeToFinish_projects) {
        this.average_timeToFinish_projects = average_timeToFinish_projects;
    }

    public ArrayList<Statistic_LocalDto> getStats_by_local() {
        return stats_by_local;
    }

    public void setStats_by_local(ArrayList<Statistic_LocalDto> stats_by_local) {
        this.stats_by_local = stats_by_local;
    }
}
