package bean;

import dao.*;
import dto.NewSkillDto;
import entity.*;
import jakarta.annotation.PostConstruct;
import jakarta.annotation.PreDestroy;
import jakarta.ejb.EJB;
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.json.JsonObject;
import jakarta.json.JsonPatch;
import jakarta.json.bind.Jsonb;
import jakarta.json.bind.JsonbBuilder;
import jakarta.json.bind.JsonbConfig;
import jakarta.json.bind.JsonbException;
import jakarta.json.stream.JsonParser;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.w3c.dom.Document;
import org.w3c.dom.Element;
import org.w3c.dom.Node;
import org.w3c.dom.NodeList;
import org.xml.sax.SAXException;

import javax.xml.parsers.DocumentBuilder;
import javax.xml.parsers.DocumentBuilderFactory;
import javax.xml.parsers.ParserConfigurationException;
import java.io.*;
import java.lang.reflect.Array;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.List;

@ApplicationScoped
public class AppManagement implements Serializable {
    private static final long serialVersionUID = 1L;
    @EJB
    UserDao userDao;
    @EJB
    TaskDao taskDao;
    @EJB
    LocalDao localDao;
    @EJB
    SkillDao skillDao;
    @EJB
    StateDao stateDao;
    @EJB
    SessionDao sessionDao;
    @EJB
    InterestDao interestDao;
    @EJB
    SkillCategoryDao skillCategoryDao;
    @EJB
    ProjectDao projectDao;

    private static final Logger logger = LogManager.getLogger(AppManagement.class);
    long currentTime = Calendar.getInstance().getTimeInMillis();

    private List<Local> workPlaceList;

    public void readWorkPlacesFromFile() {
//        final String filePath = "C:\\Users\\alexa\\OneDrive\\Ambiente de Trabalho\\AoR\\PROJETO FINAL\\dbfiles\\workPlaces.xml";
        final String filePath = "C:\\Users\\Utilizador\\Documents\\AoR 22_23\\Projeto Final\\alexandre-rui-projetofinal\\backend\\src\\main\\resources\\workPlaces.xml";
        try {
            File xmlFile = new File(filePath);
            DocumentBuilderFactory factory = DocumentBuilderFactory.newInstance();
            DocumentBuilder builder = factory.newDocumentBuilder();
            Document doc = builder.parse(xmlFile);

            // Obter o elemento raiz
            Element root = doc.getDocumentElement();

            // Obter a lista de elementos "item" dentro de "workPlaces"
            NodeList itemList = root.getElementsByTagName("item");

            // Iterar sobre a lista de elementos "item"
            for (int i = 0; i < itemList.getLength(); i++) {
                Node itemNode = itemList.item(i);
                if (itemNode.getNodeType() == Node.ELEMENT_NODE) {
                    Element itemElement = (Element) itemNode;

                    Local local = new Local();
                    // Obter o valor do elemento "id"
                    local.setId(Integer.parseInt(itemElement.getElementsByTagName("id").item(0).getTextContent()));
                    // Obter o valor do elemento "local"
                    local.setLocal(itemElement.getElementsByTagName("local").item(0).getTextContent());

                    localDao.persist(local);
                }
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
    }


    public void readStatesFromFile() {
//        final String filePath = "C:\\Users\\alexa\\OneDrive\\Ambiente de Trabalho\\AoR\\PROJETO FINAL\\dbfiles\\states.xml";
        final String filePath = "C:\\Users\\Utilizador\\Documents\\AoR 22_23\\Projeto Final\\alexandre-rui-projetofinal\\backend\\src\\main\\resources\\states.xml";

        try {
            File xmlFile = new File(filePath);
            DocumentBuilderFactory factory = DocumentBuilderFactory.newInstance();
            DocumentBuilder builder = factory.newDocumentBuilder();
            Document doc = builder.parse(xmlFile);

            // Obter o elemento raiz
            Element root = doc.getDocumentElement();

            // Obter a lista de elementos "item" dentro de "workPlaces"
            NodeList itemList = root.getElementsByTagName("item");

            // Iterar sobre a lista de elementos "item"
            for (int i = 0; i < itemList.getLength(); i++) {
                Node itemNode = itemList.item(i);
                if (itemNode.getNodeType() == Node.ELEMENT_NODE) {
                    Element itemElement = (Element) itemNode;

                    State state = new State();
                    // Obter o valor do elemento "id"
                    state.setId(Integer.parseInt(itemElement.getElementsByTagName("id").item(0).getTextContent()));
                    // Obter o valor do elemento "state"
                    state.setState(itemElement.getElementsByTagName("state").item(0).getTextContent());

                    stateDao.persist(state);
                }
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public void addSkillCategories() {
        SkillCategory s1 = new SkillCategory("Software");
        SkillCategory s2 = new SkillCategory("Hardware");
        SkillCategory s3 = new SkillCategory("Tools");
        SkillCategory s4 = new SkillCategory("Knowledge");
        skillCategoryDao.persist(s1);
        skillCategoryDao.persist(s2);
        skillCategoryDao.persist(s3);
        skillCategoryDao.persist(s4);
    }

    // verificar se o user logado tem a sessão ativa e é o mesmo que efetua o pedido
    public String authenticateUser(String token, int userId) {
        String response = "";
        checkAllSessions();

        if (token.isEmpty() || token.isBlank()) {
            response = "401"; //forbiden
        } else {
            boolean sessionTime = checkSessionTime(token); // verifica se o session Time está ativo
            if (sessionTime) {
                LoginSession sessionLoged = sessionDao.findSessionByToken(token);
                if (sessionLoged != null) {
                    User logedUser = sessionLoged.getSessionOwner();
                    if (logedUser.getUserId() == userId) {
                        response = "200";
                    } else {
                        response = "402"; //unauthorized
                    }
                }
            } else {
                response = "403";
            }
        }
        return response;
    }

    //validar login do SuperAdmin
    public String authenticateAdmin(String token, int id) {
        String response = "";
        checkAllSessions();
        SuperAdmin admin = new SuperAdmin();
        if (token.isEmpty() || token.isBlank()) {
            response = "401"; //forbiden
        } else {
            boolean sessionTime = checkSessionTime(token); // verifica se o session Time está ativo
            if (sessionTime) {
                LoginSession sessionLoged = sessionDao.findSessionByToken(token);

                if (sessionLoged != null) {
                    User logedUser = sessionLoged.getSessionOwner();
                    if (id == admin.getId()) {
                        response = "200";
                    } else {
                        response = "402"; //unauthorized
                    }
                }
            } else {
                response = "403";
            }
        }
        return response;
    }

    public void checkAllSessions() {//verifica a tabela inteira. se houverem sessoes expiradas remove-as
        List<LoginSession> sessionsList = sessionDao.findAll();
        int count = 0;
        for (LoginSession s : sessionsList) {
            if (s.getTimeSessionLoged() < currentTime || s.getToken() == null || s.getTimeSessionLoged() == 0) {
                sessionDao.remove(s);
                count++;
            }
        }
        System.out.println("Removed " + count + " sessions expired");
    }

    public boolean checkSessionTime(String token) {
        LoginSession s = sessionDao.findSessionByToken(token);

        boolean res = false;
        if (s != null) {
            long sessionTimeOut;
            if (s.getTimeSessionLoged() != 0) {
                sessionTimeOut = s.getTimeSessionLoged();
            } else {
                sessionTimeOut = 0;
            }
            if (sessionTimeOut != 0 && sessionTimeOut > currentTime) {
                s.setTimeOutSession(s.getTimeOutSession());//revalida o token para mais 15 min
                sessionDao.merge(s);
                res = true;
            }
            if (!res) {
                //s.setTimeSessionLoged(0);
                sessionDao.remove(s);
            }
            // System.out.println(sessionTimeOut);
            // System.out.println(currentTime);

        }
        logger.info("Check SessionTime successfuly. ");

        return res;
    }

    public List<Local> getAllWorkPlaces() {
        return localDao.findAll();
    }

    public String addWorkPlace(String place) {
        Local local = new Local();
        List<Local> localList = localDao.findAll();

        for (Local l : localList) {
            if (place.equals(l.getLocal())) {
                return "401";
            }
        }
        try {
            local.setLocal(place);
            local.setId(localDao.findAll().size() + 1);//tamanho da lista mais 1
            localDao.persist(local);
            logger.info("New workplace added: " + place);
            return "200";
        } catch (Exception e) {
            logger.error(e);
        }
        return "400";
    }

    public String addCategory(String category) {
        SkillCategory cat = new SkillCategory();
        List<SkillCategory> categoryList = skillCategoryDao.findAll();
        for (SkillCategory l : categoryList) {
            if (category.equals(l.getSkillCategory())) {
                return "401";
            }
        }
        try {
            skillCategoryDao.persist(cat);
            logger.info("New category skill added: " + cat);
            return "200";
        } catch (Exception e) {
            logger.error(e);
        }
        return "400";
    }

    public String addState(String state) {
        State newState = new State();
        newState.setState(state);

        List<State> stateList = stateDao.findAll();
        for (State s : stateList) {
            if (state.equals(s.getState())) {
                return "401";
            }
        }
        try {
            newState.setId(stateDao.findAll().size() + 1);//tamanho da lista mais 1
            stateDao.persist(newState);
            logger.info("New state added: " + state);
            return "200";
        } catch (Exception e) {
            logger.error(e);
        }
        return "400";
    }

    public String changeRoleOfWorkPlace(String place) {
        Local local = new Local();
        List<Local> localList = localDao.findAll();
        for (Local l : localList) {
            if (place.equals(l.getLocal())) {
                l.setActived(!l.isActived());
                logger.info("Update Role of workplace: " + place + " to " + l.isActived());
                localDao.merge(l);
                return "200";
            }
        }
        return "400";
    }

    public String addNewSkill(int userId, NewSkillDto skillPackage) {
        User user = userDao.getUserById(userId);

        String checkProjSkills = checkSkillList(user.getSkillsList(), skillPackage);
        if (checkProjSkills.equals("405")) {
            return "405";
        }

        List<Skill> skillsList = skillDao.findAll();
        for (Skill s : skillsList) { //verifica se a skill existe. Se existir adiciona-a ao User
            if (s.getSkillName().equals(skillPackage.getSkillName())) {
                user.addSkills(s);
                userDao.merge(user);
                logger.info("New skill added: " + s.getSkillName());
                return "200";
            }
        }

        //encontrar a categoria
        SkillCategory category = null;
        List<SkillCategory> categories = skillCategoryDao.findAll();
        for (SkillCategory cat : categories) {
            if (cat.getSkillCategory().equals(skillPackage.getCategoryname())) {
                category = cat;
            }
        }
        if (category != null) {
            Skill newSkill = new Skill(skillPackage.getSkillName(), category);
            try {
                user.addSkills(newSkill);
                skillDao.persist(newSkill);
                userDao.merge(user);
                logger.info("New skill created: " + newSkill.getSkillName());
                return "200";
            } catch (Exception e) {
                logger.error(e);
            }
            return "400";
        } else {
            return "404";
        }
    }

    public String addNewInterest(int userId, String interest) {
        User user = userDao.getUserById(userId);
        String newInteresst = interest.replace("\"", "");
        System.out.println(newInteresst);
        List<Interest> interessLsit = user.getInterestsList();
        String checkInterests = checkInterestsList(interessLsit, newInteresst);
        if (checkInterests.equals("405")) {
            return "405";
        }

        List<Interest> InterestsList = interestDao.findAll();
        for (Interest i : InterestsList) { //verifica se o interesse existe. Se existir adiciona-o ao User
            if (i.getInterest().equals(newInteresst)) {
                user.addInterests(i);
                userDao.merge(user);
                logger.info("New interest added: " + i.getInterest());
                return "200";
            }
        }
        Interest new_Interest = new Interest(newInteresst);
        try {
            user.addInterests(new_Interest);
            interestDao.persist(new_Interest);
            userDao.merge(user);
            logger.info("New skill created: " + new_Interest.getInterest());
            return "200";
        } catch (Exception e) {
            logger.error(e);
        }
        return "400";
    }

    public List<Interest> getAllInterests() {
        return interestDao.findAll();
    }

    public List<Skill> getAllSkills() {
        return skillDao.findAll();
    }

    public List<SkillCategory> getAllSkillsCat() {
        return skillCategoryDao.findAll();
    }

    public List<String> getProjStates() {
        List<String> list = new ArrayList<>();
        list.add("Planning");
        list.add("Ready");
        list.add("In Progress");
        list.add("Finished");
        list.add("Cancelled");
        list.add("Proposed for Contest");
        list.add("Approved for Contest");
        list.add("Refused for Contest");
        list.add("Planned");
        return list;
    }

    public List<String> getContestStates() {
        List<String> list = new ArrayList<>();
        list.add("Planning");
        list.add("Open");
        list.add("Ongoing");
        list.add("Concluded");

        return list;
    }

    public String checkSkillList(List<Skill> skillList, NewSkillDto skillPakage) {
        for (Skill s : skillList) {
            if (s.getSkillName().equals(skillPakage.getSkillName())) {
                return "405";
            }
        }
        return "200";
    }

    public String checkInterestsList(List<Interest> interessLsit, String interest) {
        for (Interest i : interessLsit) {
            if (i.getInterest().equals(interest)) {
                return "405";
            }
        }
        return "200";
    }

    public String changeRole_ContestManager(int userId) {
        try {
            User u = userDao.getUserById(userId);
            boolean user_on_project = checkUserOnProjets(u);
            if (!u.isContestManager() && user_on_project) {
                return "405"; //user está num projeto, não pode ser manager de um concurso
            }
            u.setContestManager(!u.isContestManager());

            if (u.isContestManager()) {
                u.setProfile_visibility(false);
                userDao.merge(u);
                logger.info("User " + userId + " was promoted to contest manager");
            } else {
                logger.info("User " + userId + " was demoted from contest manager");
            }
        } catch (Exception e) {
            logger.error(e);
            return "400";
        }
        return "200";
    }

    public boolean checkUserOnProjets(User u) {
        List<Project> allProjects = projectDao.findAll();
        for (Project p : allProjects) {
            if (!p.getState().getState().equals("Cancelled") && !p.getState().getState().equals("Finished") && !p.getState().getState().equals("Refused for Contest")) {
                for (User user : p.getMembers()) {
                    if (user.getUserId() == u.getUserId()) {
                        return true;
                    }
                }
            }
        }
        return false;
    }

    public User getSomeContestManager() {
        List<User> allContestManagers = getContestManagers();
        if (allContestManagers.size() != 0) {
            return allContestManagers.get(0);
        }
        return null;
    }

    public List<User> getContestManagers() {
        List<User> allContestManagers = userDao.getAllUsers();
        List<User> result = new ArrayList<>();
        for (User u : allContestManagers) {
            if (u.isContestManager()) {
                result.add(u);
            }
        }
        return result;
    }
}




